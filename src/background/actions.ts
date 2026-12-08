const browser = require("webextension-polyfill");
const JSZip = require("jszip");

import State, {
  getPageRules,
  isDownloadingInProgress,
  isScriptUsed,
} from "@common/state";
import { SCRIPTS, PAGES } from "@common/consts";
import {
  executeScript,
  getCurrentTab,
  fetchContent,
  updateAllOriginalUrls,
  gatherAllThumbnails,
  browserDownload,
  checkFileForErrors,
} from "./helpers";
import Errors, { FetchFileErrors } from "./errors";
import Messages from "@common/messages";
import { updatePopup, updatePopupLog } from "./messages";
import { combine } from "@common/helpers";

export async function runUserScript(currentTab?: ITab) {
  const { active, saveMethod, tabs } = State.get();
  const tab = currentTab || (await getCurrentTab());
  const { id } = tab;

  const tabState = tabs[id];
  if (!isScriptUsed(id, SCRIPTS.PAGE)) {
    if (!active) {
      return false;
    }

    await executeScript(tab, SCRIPTS.PAGE);
    isScriptUsed(id, SCRIPTS.PAGE, true);
  }

  if (
    tabState &&
    tabState.active === active &&
    tabState.saveMethod === saveMethod
  ) {
    return;
  }

  await Messages.switchClickHandler({ active, saveMethod }, tab.id);
  tabs[id] = { ...tabState, active, saveMethod };
  await State.set({ tabs });
}

export async function saveContent(
  data: IMessageSaveContent,
  currentTab: ITab,
  options: IDownloadOptions,
  orderedNumber: number,
) {
  const tab = currentTab || (await getCurrentTab());
  const { response, filename, folderPath, isValid } = await fetchContent(
    data,
    tab,
    options,
    orderedNumber,
  );

  if (!isValid) {
    return;
  }

  await browserDownload(await response!.blob(), filename!, folderPath!, tab);
}

export async function downloadAllOriginalImages(options: IDownloadOptions) {
  const tab = await getCurrentTab();
  const imagesData =
    options.imagesData || (await gatherAllThumbnails(options, tab));

  if (!imagesData.length) {
    updatePopupLog({ ...Errors.noThumbnails(tab, options) });
    return;
  }

  await updateAllOriginalUrls(imagesData, options, tab);

  const filteredImagesData = [] as IImageFullData[];
  imagesData.forEach((imageData: IImageFullData, i: number) => {
    imageData.orderedNumber = options.startingNumber! + i;
    imageData.downloadUrl = imageData.original.url;

    if (checkFileForErrors({ url: imageData.original.url }, options)) {
      updatePopupLog({
        ...FetchFileErrors.Url({ url: imageData.original.url }, options, i),
      });
      return;
    }

    filteredImagesData.push(imageData);
  });

  if (!filteredImagesData.length) {
    return;
  }

  options.asArchive
    ? await downloadAllOriginalImagesAsArchive(options, filteredImagesData, tab)
    : await downloadAllOriginalImagesRaw(options, filteredImagesData, tab);
}

async function downloadAllOriginalImagesRaw(
  options: IDownloadOptions,
  imagesData: IImageFullData[],
  tab: ITab,
) {
  isDownloadingInProgress(tab.id, true);

  for (
    let i = options.positionFrom! - 1;
    i < imagesData.length && i !== options.positionTo;
    i++
  ) {
    const imageData = imagesData[i];
    if (isDownloadingInProgress(tab.id)) {
      await updatePopup(
        {
          currentFile: `Downloading: ${imageData.original.url}`,
          currentCount: i + 1,
          total: imagesData.length,
        },
        tab,
      );
      await saveContent(imageData, tab, options, i);
    }
  }

  await updatePopup({ total: 0 }, tab);
  isDownloadingInProgress(tab.id, false);
}

async function downloadAllOriginalImagesAsArchive(
  options: IDownloadOptions,
  imagesData: IImageFullData[],
  tab: ITab,
) {
  const { positionFrom, positionTo } = options;
  isDownloadingInProgress(tab.id, true);

  const zip = new JSZip();

  var content;
  for (
    let i = positionFrom! - 1;
    i < imagesData.length && i !== positionTo;
    i++
  ) {
    if (isDownloadingInProgress(tab.id)) {
      const imageData = imagesData[i];
      await updatePopup(
        {
          currentFile: `Downloading: ${imageData.original.url}`,
          currentCount: i + 1,
          total: imagesData.length,
        },
        tab,
      );

      content = await fetchContent(imageData, tab, options, i);

      if (!content.isValid) {
        continue;
      }

      const file = await content.response!.arrayBuffer();
      zip.file(content.filename, file);
    }
  }

  const zipData = await zip.generateAsync({
    type: "blob",
    streamFiles: true,
  });

  await updatePopup({ total: 0 }, tab);
  isDownloadingInProgress(tab.id, false);

  await browserDownload(
    zipData,
    `${content?.name}.zip`,
    content!.folderPath!,
    tab,
  );
}

export function openSettings(message: IMessageOpenSettings) {
  browser.tabs.create({ active: true, url: PAGES.SETTINGS });

  if (message) {
    // Messages.predefineSpecialRule
  }
}

export async function openGalleryPage(options: IDownloadOptions) {
  const imagesTab = await getCurrentTab();
  const imagesData =
    options.imagesData || (await gatherAllThumbnails(options, imagesTab));
  const pageRules = getPageRules(imagesData[0].thumbnail.href);
  const previousOptions = options.options;
  delete options.options;

  const filteredImagesData = [] as IImageFullData[];
  const originalHrefs = {
    urlsExclude: options.originalHrefExclude,
    urlsInclude: options.originalHrefInclude,
  };
  const thumbnailUrls = {
    urlsExclude: options.thumbnailUrlsExclude,
    urlsInclude: options.thumbnailUrlsInclude,
  };

  imagesData.forEach((imageData: IImageFullData, i: number) => {
    const urls = [
      {
        url: imageData.original.href,
        options: originalHrefs,
      },
      {
        url: imageData.thumbnail.url,
        options: thumbnailUrls,
      },
    ];

    for (const { url, options } of urls) {
      if (checkFileForErrors({ url }, options)) {
        updatePopupLog(
          {
            ...FetchFileErrors.Url({ url }, options, i),
          },
          imagesTab,
        );
        return;
      }
    }

    filteredImagesData.push(imageData);
  });

  if (!filteredImagesData.length) {
    updatePopupLog({ ...Errors.noThumbnails(imagesTab, options) });
    return;
  }

  // const combinedOptions = combine(options, previousOptions!);
  await State.set({
    galleryData: {
      imagesData: filteredImagesData,
      // options: combinedOptions,
      options,
      ...pageRules,
    },
  });

  await browser.tabs.create({
    active: true,
    url: PAGES.IMAGES_GALLERY,
  });
}

export function showDownload({ downloadId }: IMessageShowDownload) {
  browser.downloads.show(downloadId);
}

export function openDownload({ downloadId }: IMessageShowDownload) {
  browser.downloads.open(downloadId);
}
