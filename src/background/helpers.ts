const browser = require("webextension-polyfill");

import {
  getPageRules,
  isDownloadingInProgress,
  isScriptUsed,
} from "@common/state";
import Messages from "@common/messages";
import { updatePopup, updatePopupLog } from "./messages";
import { getFileName, isHTTPUrl, isIncluded } from "@common/helpers";
import { SCRIPTS, FETCH_FILE_ERRORS } from "@common/consts";
import Errors, { FetchFileErrors } from "./errors";

export async function executeScript(tab: ITab, file: string) {
  if (!isHTTPUrl(tab.url || tab.pendingUrl)) {
    console.error(`Tried to execute script "${file}" on non HTTP tab ${tab.url}`);
    return;
  }
  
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
    console.error(e);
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
          orderedNumber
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

  const { originalSelector, isFocusOnTabRequired } = getPageRules(
    imageData.original.href,
  );
  imageData.original.selector = options?.originalSelector || originalSelector;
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
    filename: `${fileFolder}${filename}`,
  });

  updatePopupLog({ downloadId, text: [filename] }, tab);
}

export function checkFileForErrors(
  { url, file }: { url: string; file?: Blob },
  options: IDownloadOptions,
) {
  if (!options) {
    return;
  }

  const {
    urlsExclude,
    urlsInclude,
    sizeMax,
    sizeMin,
    typesExclude,
    typesInclude,
  } = options;

  if (isIncluded(url, urlsExclude) || urlsInclude.length && !isIncluded(url, urlsInclude)) {
    return FETCH_FILE_ERRORS.URL;
  }

  if (file) {
    if (file.size > sizeMax! || file.size < sizeMin!) {
      return FETCH_FILE_ERRORS.SIZE;
    }

    if (isIncluded(file.type, typesExclude) || typesInclude.length && !isIncluded(file.type, typesInclude)) {
      return FETCH_FILE_ERRORS.TYPE;
    }
  }
}
