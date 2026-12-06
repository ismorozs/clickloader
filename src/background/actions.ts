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
} from "./helpers";
import { isHTTPUrl } from "@common/helpers";
import Messages from "@common/messages";
import { updatePopup } from "./messages";

export async function runUserScript(currentTab?: ITab) {
  const { active, saveMethod, tabs } = State.get();
  const { id, url } = currentTab || (await getCurrentTab());

  const tab = tabs[id];
  if (!isScriptUsed(id, SCRIPTS.PAGE)) {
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
  options?: IDownloadOptions,
) {
  const { response, fileName, folderPath, isValid } = await fetchContent(
    data,
    options,
  );

  if (!isValid) {
    return;
  }

  await browserDownload(await response.blob(), fileName, folderPath);
}

export async function downloadAllOriginalImages(
  message: IMessageDownloadAllImages,
) {
  const imagesData = message.imagesData || (await gatherAllThumbnails());
  const downloadTab = message.downloadTab || (await getCurrentTab());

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
      await updatePopup(
        {
          currentFile: `Downloading: ${imageData.original.url}`,
          currentCount: i + 1,
          total: imagesData.length,
        },
        downloadTab,
      );
      await saveContent(imageData, options);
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
      await updatePopup(
        {
          currentFile: `Downloading: ${imageData.original.url}`,
          currentCount: i + 1,
          total: imagesData.length,
        },
        downloadTab,
      );

      content = await fetchContent(imageData, {
        ...options,
        prefix: `${startPrefix + i}. `,
      });

      if (!content.isValid) {
        continue;
      }

      const file = await content.response.arrayBuffer();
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
  );
}

export function openSettings(message: IMessageOpenSettings) {
  browser.tabs.create({ active: true, url: PAGES.SETTINGS });

  if (message) {
    // Messages.predefineSpecialRule
  }
}

export async function openGalleryPage() {
  const imagesTab = await getCurrentTab();
  const imagesData = await gatherAllThumbnails();

  const galleryTab = await browser.tabs.create({
    active: true,
    url: PAGES.IMAGES_GALLERY,
  });

  Messages.setupGallery({ imagesTab, imagesData }, galleryTab.id);
}

export function showDownload({ downloadId }: IMessageShowDownload) {
  browser.downloads.show(downloadId);
}

export function openDownload({ downloadId }: IMessageShowDownload) {
  browser.downloads.open(downloadId);
}
