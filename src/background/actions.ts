const browser = require("webextension-polyfill");
const JSZip = require("jszip");

import State, { isDownloadingInProgress, isScriptUsed } from "@common/state";
import { SCRIPTS, PAGES } from "@common/consts";
import {
  executeScript,
  getCurrentTab,
  prepareDownloadingArgs,
  updateAllOriginalUrls,
  gatherAllThumbnails,
} from "./helpers";
import Errors from "./errors";
import { isHTTPUrl } from "@common/helpers";
import Messages from "@common/messages";
import { updatePopup, updatePopupLog, updatePopupLoading } from "./messages";

export async function runUserScript(currentTab?: ITab) {
  const { active, saveMethod, tabs } = State.get();
  const { id, url } = currentTab || (await getCurrentTab());

  if (!isHTTPUrl(url)) {
    return;
  }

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

export async function saveContent(data: IMessageSaveContent) {
  const { downloadUrl, fullFileName, fileName } =
    await prepareDownloadingArgs(data);

  let downloadId;
  try {
    const response = await fetch(downloadUrl);
    const file = await response.clone().blob();
    if (file.type.startsWith("text")) {
      throw Error;
    }
    downloadId = await download(URL.createObjectURL(file), fullFileName);
  } catch (e) {
    updatePopupLog({ ...Errors.noOriginalNotMedia(data) });
    downloadId = await download(data.thumbnail.url, fullFileName);
  }

  updatePopupLog({ downloadId, text: [fileName] });
}

export async function downloadAllOriginalImages(
  raw?: boolean,
  message?: IMessageDownloadAllImagesRaw,
) {
  const { imagesData, downloadTab } = message
    ? message
    : {
        imagesData: await gatherAllThumbnails(),
        downloadTab: await getCurrentTab(),
      };

  await updateAllOriginalUrls(imagesData, downloadTab);

  raw
    ? await downloadAllOriginalImagesRaw({ imagesData, downloadTab })
    : await downloadAllOriginalImagesAsArchive({ imagesData, downloadTab });
}

async function downloadAllOriginalImagesRaw(
  message: IMessageDownloadAllImagesRaw,
) {
  const { imagesData, downloadTab } = message;

  isDownloadingInProgress(downloadTab.id, true);

  for (let i = 0; i < imagesData.length; i++) {
    const imageData = imagesData[i];

    if (isDownloadingInProgress(downloadTab.id)) {
      await updatePopupLoading(
        `Downloading: ${imageData.original.url}`,
        i + 1,
        imagesData.length,
        downloadTab,
      );
      await saveContent({ ...imageData });
    }
  }

  await updatePopup({ total: 0 }, downloadTab);

  isDownloadingInProgress(downloadTab.id, false);
}

async function downloadAllOriginalImagesAsArchive(
  message: IMessageDownloadAllImagesRaw,
) {
  const { imagesData, downloadTab } = message;

  isDownloadingInProgress(downloadTab.id, true);

  const zip = new JSZip();

  var args;
  for (let i = 0; i < imagesData.length; i++) {
    if (isDownloadingInProgress(downloadTab.id)) {
      const imageData = imagesData[i];
      await updatePopupLoading(
        `Downloading: ${imageData.original.url}`,
        i + 1,
        imagesData.length,
        downloadTab,
      );
      args = await prepareDownloadingArgs(imageData, `${i + 1}. `);
      let fileExtension = "";
      let response = await fetch(args.downloadUrl);
      const { type } = await response.clone().blob();

      if (type.startsWith("text")) {
        response = await fetch(imageData.thumbnail.url);
        fileExtension = `.${args.thumbnailExtension}`;
      }

      const file = await response.arrayBuffer();
      zip.file(`${args.fileName}${fileExtension}`, file);
    }
  }

  const zipData = await zip.generateAsync({
    type: "blob",
    streamFiles: true,
  });

  const downloadId = await download(
    URL.createObjectURL(zipData),
    `${args!.fullFileName}.zip`,
  );
  await updatePopupLog({ downloadId, text: [`${args!.fileName}.zip`] }, downloadTab);
  await updatePopup({ total: 0 }, downloadTab);

  isDownloadingInProgress(downloadTab.id, false);
}

async function download(url: string, filename: string) {
  return browser.downloads.download({ url, saveAs: false, filename });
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
