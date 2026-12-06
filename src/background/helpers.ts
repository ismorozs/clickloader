const browser = require("webextension-polyfill");

import State, {
  getPageRules,
  isDownloadingInProgress,
  isScriptUsed,
} from "@common/state";
import Messages from "@common/messages";
import { updatePopup, updatePopupLog } from "./messages";
import { extractExtension, getFileName } from "@common/helpers";
import { SCRIPTS } from "@common/consts";
import Errors from "./errors";

export async function executeScript(tabId: number, file: string) {
  try {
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
  } catch (e) {
    console.error(e);
  }
}

export function getCurrentTab() {
  return browser.tabs
    .query({ active: true, currentWindow: true })
    .then((tabs: ITab[]) => tabs[0]);
}

export async function fetchContent(
  data: IImageFullData,
  options?: IDownloadOptions,
) {
  const args = await prepareDownloadingArgs(data, options?.prefix);

  let response;
  let file;
  let fileName = args.fileName;
  let downloadUrl = args.downloadUrl;
  try {
    response = await fetch(downloadUrl);
    file = await response.clone().blob();
    if (file.type.startsWith("text")) {
      throw Error;
    }
  } catch (e) {
    updatePopupLog({ ...Errors.noOriginalNotMedia(data) });
    downloadUrl = args.thumbnailUrl;
    response = await fetch(downloadUrl);
    file = await response.clone().blob();
    fileName = args.thumbnailFileName;
  }

  return {
    response,
    ...args,
    fileName,
    isValid: isValidFile(file, downloadUrl, options!),
  };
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
  const name = getFileName(imageData, pageRules.naming || saveNaming);
  const namePrefix = prefix ? prefix : "";
  const fileName = `${namePrefix}${name}.${fileExtension}`;

  return {
    downloadUrl,
    thumbnailUrl: imageData.thumbnail.url,
    fileName,
    thumbnailFileName: `${fileName}.${thumbnailExtension}`,
    folderPath,
    name,
  };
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
      await updatePopup(
        {
          currentFile: `Fetching: ${imagesData[i].original.url}`,
          currentCount: i + 1,
          total: imagesData.length,
        },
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

  if (!isScriptUsed(id, SCRIPTS.PAGE)) {
    await executeScript(id, SCRIPTS.PAGE);
    isScriptUsed(id, SCRIPTS.PAGE, true);
  }

  return Messages.gatherAllThumbnails({ thumbnailSelector }, id);
}

export async function browserDownload(
  file: Blob,
  filename: string,
  fileFolder: string,
) {
  const downloadId = await browser.downloads.download({
    url: URL.createObjectURL(file),
    saveAs: false,
    filename: `${fileFolder}${filename}`,
  });

  updatePopupLog({ downloadId, text: [filename] });
}

function isValidFile(
  file: Blob,
  url: string,
  options: IDownloadOptions,
) {
  if (!options) {
    return true;
  }

  const { sizeMax, sizeMin, typesExclude, typesInclude } = options;

  if (file.size > sizeMax || file.size < sizeMin) {
    updatePopupLog({ ...Errors.notValidSize(file, url, options) });
    return false;
  }

  if (
    (typesExclude.length &&
      typesExclude.some((format: string) => file.type.indexOf(format) > -1)) ||
    (typesInclude.length &&
      !typesInclude.some((format: string) => file.type.indexOf(format) > -1))
  ) {
    updatePopupLog({ ...Errors.notValidType(file, url, options) });
    return false;
  }

  return true;
}
