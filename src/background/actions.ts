const browser = require("webextension-polyfill");
const JSZip = require("jszip");

import State, { isDownloadingInProgress, isScriptUsed } from "@common/state";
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
import { isHTTPUrl } from "@common/helpers";
import Messages from "@common/messages";
import { updatePopup, updatePopupLog } from "./messages";

export async function runUserScript(currentTab?: ITab) {
  const { active, saveMethod, tabs } = State.get();
  const { id, url } = currentTab || (await getCurrentTab());

  const tab = tabs[id];
  if (isHTTPUrl(url) && !isScriptUsed(id, SCRIPTS.PAGE)) {
    if (!active) {
      return false;
    }

    await executeScript(id, SCRIPTS.PAGE);
    isScriptUsed(id, SCRIPTS.PAGE, true);
  }

  if (tab && tab.active === active && tab.saveMethod === saveMethod) {
    return;
  }

  await Messages.switchClickHandler({ active, saveMethod });
  tabs[id] = { ...tab, active, saveMethod };
  await State.set({ tabs });
}

export async function saveContent(
  data: IMessageSaveContent,
  downloadTab: ITab,
  options?: IDownloadOptions,
) {
  const { response, fileName, folderPath, isValid } = await fetchContent(
    data,
    downloadTab,
    options,
  );

  if (!isValid) {
    return;
  }

  await browserDownload(
    await response!.blob(),
    fileName,
    folderPath,
    downloadTab,
  );
}

export async function downloadAllOriginalImages(
  message: IMessageDownloadAllImages,
) {
  const imagesData = message.imagesData || (await gatherAllThumbnails(message.options));
  const downloadTab = message.downloadTab || (await getCurrentTab());

  if (!imagesData.length) {
    updatePopupLog({ ...Errors.noThumbnails(downloadTab, message.options) });
    return;
  }

  await updateAllOriginalUrls(imagesData, downloadTab);

  message.options.asArchive
    ? await downloadAllOriginalImagesAsArchive({
        ...message,
        imagesData,
        downloadTab,
      })
    : await downloadAllOriginalImagesRaw({
        ...message,
        imagesData,
        downloadTab,
      });
}

async function downloadAllOriginalImagesRaw({
  imagesData,
  downloadTab,
  options,
}: IMessageDownloadAllImages) {
  isDownloadingInProgress(downloadTab.id, true);

  for (
    let i = options.positionFrom - 1;
    i < imagesData.length && i !== options.positionTo;
    i++
  ) {
    const imageData = imagesData[i];

    if (isDownloadingInProgress(downloadTab.id)) {
      if (checkFileForErrors({ url: imageData.original.url }, options)) {
        updatePopupLog({
          ...FetchFileErrors.Url(imageData.original.url, options),
        });
        continue;
      }

      await updatePopup(
        {
          currentFile: `Downloading: ${imageData.original.url}`,
          currentCount: i + 1,
          total: imagesData.length,
        },
        downloadTab,
      );
      await saveContent(imageData, downloadTab, options);
    }
  }

  await updatePopup({ total: 0 }, downloadTab);
  isDownloadingInProgress(downloadTab.id, false);
}

async function downloadAllOriginalImagesAsArchive({
  imagesData,
  downloadTab,
  options,
}: IMessageDownloadAllImages) {
  const { startPrefix, positionFrom, positionTo } = options;
  isDownloadingInProgress(downloadTab.id, true);

  const zip = new JSZip();

  var content;
  for (
    let i = positionFrom - 1;
    i < imagesData.length && i !== positionTo;
    i++
  ) {
    if (isDownloadingInProgress(downloadTab.id)) {
      const imageData = imagesData[i];
      if (checkFileForErrors({ url: imageData.original.url }, options)) {
        updatePopupLog({
          ...FetchFileErrors.Url(imageData.original.url, {
            ...options,
            prefix: `${startPrefix + i}. `,
          }),
        });
        continue;
      }
      await updatePopup(
        {
          currentFile: `Downloading: ${imageData.original.url}`,
          currentCount: i + 1,
          total: imagesData.length,
        },
        downloadTab,
      );

      content = await fetchContent(imageData, downloadTab, {
        ...options,
        prefix: `${startPrefix + i}. `,
      });

      if (!content.isValid) {
        continue;
      }

      const file = await content.response!.arrayBuffer();
      zip.file(content.fileName, file);
    }
  }

  const zipData = await zip.generateAsync({
    type: "blob",
    streamFiles: true,
  });

  await updatePopup({ total: 0 }, downloadTab);
  isDownloadingInProgress(downloadTab.id, false);

  await browserDownload(
    zipData,
    `${content?.name}.zip`,
    content!.folderPath,
    downloadTab,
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
  const imagesData = await gatherAllThumbnails(options);

  const filteredImagesData = [] as IImageFullData[];

  imagesData.forEach((imageData: IImageFullData) => {
    if (checkFileForErrors({ url: imageData.original.href }, options)) {
      updatePopupLog({
        ...FetchFileErrors.Url(imageData.original.href, options),
      }, imagesTab);
      return;
    }
    filteredImagesData.push(imageData)
  });

  if (!filteredImagesData.length) {
    updatePopupLog({ ...Errors.noThumbnails(imagesTab, options) });
    return;
  }

  const galleryTab = await browser.tabs.create({
    active: true,
    url: PAGES.IMAGES_GALLERY,
  });

  Messages.setupGallery({ imagesData }, galleryTab.id);
}

export function showDownload({ downloadId }: IMessageShowDownload) {
  browser.downloads.show(downloadId);
}

export function openDownload({ downloadId }: IMessageShowDownload) {
  browser.downloads.open(downloadId);
}
