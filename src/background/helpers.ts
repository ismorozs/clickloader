const browser = require("webextension-polyfill");

import {
  getPageSettings,
  isDownloadingInProgress,
  isScriptUsed,
} from "@common/state";
import Messages from "@common/messages";
import State from "@common/state";
import { updatePopup, updatePopupLog } from "./messages";
import {
  extractExtension,
  removeForbiddenCharacters,
  extractOriginalFileName,
  checkFileForErrors,
  normalizeFolderName,
} from "@common/helpers";
import { SCRIPTS, FETCH_FILE_ERRORS, MAX_FILE_NAME } from "@common/consts";
import Errors, { FetchFileErrors } from "./errors";

export async function executeScript(tab: ITab, file: string) {
  try {
    try {
      return await browser.scripting.executeScript({
        target: {
          tabId: tab.id,
        },
        files: [file],
      });
    } catch (e) {
      return await browser.tabs.executeScript(tab.id, { file });
    }
  } catch (e) {
    console.log(`!!! Error executing "${file}" on ${tab.url}`, e);
  }
}

export async function getCurrentTab() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  return tab;
}

export async function fetchContent(
  data: IImageFullData,
  tab: ITab,
  options: IDownloadOptions,
  orderedNumber?: number,
) {
  let response;
  let file;
  data.downloadUrl =
    data.original.url || (await getOriginalUrl(data, options!, tab));
  let errorName;
  try {
    try {
      response = await fetch(data.downloadUrl);
      file = await response.clone().blob();
      if (file.type.startsWith("text")) {
        throw Error;
      }
    } catch (e) {
      updatePopupLog({ ...Errors.noOriginalNotMedia(data) }, tab);
      data.downloadUrl = data.thumbnail.url;
      if (!data.thumbnail.url) {
        updatePopupLog({ ...Errors.notUsualThumbnail(data.thumbnail.url) }, tab);
        throw Error;
      }
      response = await fetch(data.downloadUrl);
      file = await response.clone().blob();
    }
    errorName = checkFileForErrors({ url: data.downloadUrl, file }, options!);
  } catch (e) {
    errorName = FETCH_FILE_ERRORS.GENERAL;
  }

  Object.assign(data, getFileName(data, options!));

  if (FetchFileErrors[errorName as keyof typeof FetchFileErrors]) {
    updatePopupLog(
      {
        ...FetchFileErrors[errorName as keyof typeof FetchFileErrors](
          { url: data.downloadUrl, file: file! },
          options,
          orderedNumber,
        ),
      },
      tab,
    );
  }

  return {
    response,
    isValid: !errorName,
    ...data,
  };
}

export async function getOriginalUrl(
  imageData: IImageFullData,
  options: IDownloadOptions,
  tab: ITab,
) {
  if (!imageData.original.href) {
    return imageData.thumbnail.url;
  }

  const { originalSelector, isFocusOnTabRequired } = getPageSettings(
    imageData.original.href,
  );
  imageData.original.selector = options?.originalSelector || originalSelector!;
  const { id } = await getCurrentTab();

  let originalUrl;

  if (originalSelector) {
    try {
      var newTab = await browser.tabs.create({
        url: imageData.original.href,
        active: !!isFocusOnTabRequired,
      });
      await executeScript(newTab, SCRIPTS.GET_ORIGINAL_IMAGE_URL);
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
      updatePopupLog({ ...Errors.noOriginalWrongSelector(imageData) }, tab);
    }
  } else {
    originalUrl = imageData.original.href;
  }

  return originalUrl;
}

export async function updateAllOriginalUrls(
  imagesData: IImageFullData[],
  options: IDownloadOptions,
  tab: ITab,
) {
  isDownloadingInProgress(tab.id, true);

  for (
    let i = options.positionFrom! - 1;
    i < imagesData.length && i !== options.positionTo;
    i++
  ) {
    const { original } = imagesData[i];
    if (!original.url && isDownloadingInProgress(tab.id)) {
      await updatePopup(
        {
          currentFile: `Fetching: ${imagesData[i].original.href}`,
          currentCount: i + 1,
          total: imagesData.length,
        },
        tab,
      );
      original.url = await getOriginalUrl(imagesData[i], options, tab);
    }
  }

  isDownloadingInProgress(tab.id, false);

  return imagesData;
}

export async function gatherAllThumbnails(
  options: IDownloadOptions,
  tab: ITab,
) {
  if (!isScriptUsed(tab.id, SCRIPTS.PAGE)) {
    await executeScript(tab, SCRIPTS.PAGE);
    isScriptUsed(tab.id, SCRIPTS.PAGE, true);
  }

  return Messages.gatherAllThumbnails(options, tab.id);
}

export async function browserDownload(
  file: Blob,
  filename: string,
  fileFolder: string,
  tab: ITab,
) {
  const downloadId = await browser.downloads.download({
    url: URL.createObjectURL(file),
    saveAs: false,
    filename: `${fileFolder ? `${fileFolder}/` : ""}${filename}`,
  });

  updatePopupLog({ downloadId, text: [filename] }, tab);
}

export function getFileName(
  pictureData: IImageFullData,
  options: IDownloadOptions,
) {
  const defaultRules = State.get();
  const { thumbnail, original, orderedNumber, downloadUrl } = pictureData;
  const pageRules = getPageSettings(thumbnail.href);
  const { suffix, prefix, filenameLength } = options || {};

  const fileNaming =
    options?.fileNaming || pageRules.fileNaming || defaultRules.fileNaming;
  const saveFolder = options?.saveFolder || pageRules.saveFolder || "";

  const longName =
    fileNaming === "URL"
      ? thumbnail.href
      : fileNaming === "Original"
        ? extractOriginalFileName(original.url || original.href)
        : thumbnail.title;

  const namePrefix =
    fileNaming !== "Original" ? (prefix ? `${orderedNumber}. ` : "") : "";
  const nameSuffix =
    fileNaming !== "Original"
      ? orderedNumber || suffix
        ? ` (${orderedNumber})`
        : ""
      : "";
  const name = removeForbiddenCharacters(longName).substring(
    0,
    filenameLength || MAX_FILE_NAME,
  );
  const folderPath = normalizeFolderName(`${defaultRules.saveFolder}/${saveFolder}/`);
  const fileExtension = extractExtension(downloadUrl);
  const filename = `${namePrefix}${name}${nameSuffix}.${fileExtension}`;

  return { name, filename, folderPath };
}
