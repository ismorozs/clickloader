const browser = require("webextension-polyfill");

import State, {
  getPageRules,
  isDownloadingInProgress,
  isScriptUsed,
} from "@common/state";
import Messages from "@common/messages";
import { MessageGatherAllThumbnails } from "@common/messages/thumbnails";
import { updatePopupLoading, updatePopupLog } from "./messages";
import { extractExtension, getFileName } from "@common/helpers";
import { SCRIPTS } from "@common/consts";
import Errors from "./errors";

export async function executeScript(tabId: number, file: string) {
  try {
    return await browser.scripting.executeScript({
      target: {
        tabId,
      },
      files: [file],
    });
  } catch (e) {
    return await browser.tabs.executeScript(tabId, { file });
  }
}

export function getCurrentTab() {
  return browser.tabs
    .query({ active: true, currentWindow: true })
    .then((tabs: ITab[]) => tabs[0]);
}

export async function prepareDownloadingArgs(
  imageData: IImageFullData,
  prefix?: string,
) {
  const { saveNaming, saveFolder } = State.get();
  const pageRules = getPageRules(imageData.thumbnail.href);

  const downloadUrl =
    imageData.original.url || (await getOriginalUrl(imageData));
  const folderPath =
    `${saveFolder ? saveFolder + "/" : ""}${pageRules.folder}/`.replace(
      /\/+/g,
      "/",
    );
  const fileExtension = extractExtension(downloadUrl);
  const thumbnailExtension =
    imageData.thumbnail.url && extractExtension(imageData.thumbnail.url);
  const name = getFileName(imageData, pageRules.naming || saveNaming, {
    prefix,
  });
  const fileName = `${name}.${fileExtension}`;
  const fullFileName = `${folderPath}${fileName}`;

  return { downloadUrl, fullFileName, fileName, thumbnailExtension };
}

export async function getOriginalUrl(imageData: IImageFullData) {
  if (!imageData.original.href) {
    return imageData.thumbnail.url;
  }

  const { originalSelector, isFocusOnTabRequired } = getPageRules(
    imageData.original.href,
  );
  imageData.original.selector = originalSelector;
  const { id } = await getCurrentTab();

  let originalUrl;

  if (originalSelector) {
    try {
      var newTab = await browser.tabs.create({
        url: imageData.original.href,
        active: !!isFocusOnTabRequired,
      });
      await executeScript(newTab.id, SCRIPTS.GET_ORIGINAL_IMAGE_URL);
      originalUrl = await Messages.getOriginalImageUrl(
        originalSelector,
        newTab.id,
      );

      if (!originalUrl) {
        throw Error;
      }

      if (isFocusOnTabRequired) {
        browser.tabs.update(id, { active: true });
      }
      browser.tabs.remove([newTab.id]);
    } catch (e) {
      originalUrl = imageData.thumbnail.url;
      updatePopupLog({ ...Errors.noOriginalWrongSelector(imageData) });
    }
  } else {
    originalUrl = imageData.original.href;
  }

  return originalUrl;
}

export async function updateAllOriginalUrls(
  imagesData: IImageFullData[],
  downloadTab: ITab,
) {
  isDownloadingInProgress(downloadTab.id, true);

  for (let i = 0; i < imagesData.length; i++) {
    const { original } = imagesData[i];
    if (!original.url && isDownloadingInProgress(downloadTab.id)) {
      await updatePopupLoading(
        `Fetching: ${imagesData[i].original.href}`,
        i + 1,
        imagesData.length,
        downloadTab,
      );
      original.url = await getOriginalUrl(imagesData[i]);
    }
  }

  isDownloadingInProgress(downloadTab.id, false);

  return imagesData;
}

export async function gatherAllThumbnails() {
  const { id, url } = await getCurrentTab();
  const { thumbnailSelector } = getPageRules(url);

  if (!isScriptUsed(id, SCRIPTS.GATHER_ALL_THUMBNAILS)) {
    await executeScript(id, SCRIPTS.GATHER_ALL_THUMBNAILS);
    isScriptUsed(id, SCRIPTS.GATHER_ALL_THUMBNAILS, true);
  }

  return MessageGatherAllThumbnails({ thumbnailSelector }, id);
}
