const browser = require("webextension-polyfill");

import State, {
  getPageRules,
  isDownloadingInProgress,
  isScriptUsed,
} from "@common/state";
import Messages from "@common/messages";
import { updatePopup, updatePopupLog } from "./messages";
import { extractExtension, getFileName } from "@common/helpers";
import { SCRIPTS, FETCH_FILE_ERRORS } from "@common/consts";
import Errors, { FetchFileErrors } from "./errors";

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
  tab: ITab,
  options?: IDownloadOptions,
) {
  const args = await prepareDownloadingArgs(data, options!);

  let response;
  let file;
  let fileName = args.fileName;
  let downloadUrl = args.downloadUrl;
  let errorName;
  try {
    try {
      response = await fetch(downloadUrl);
      file = await response.clone().blob();
      if (file.type.startsWith("text")) {
        throw Error;
      }
    } catch (e) {
      updatePopupLog({ ...Errors.noOriginalNotMedia(data) }, tab);
      downloadUrl = args.thumbnailUrl;
      response = await fetch(downloadUrl);
      file = await response.clone().blob();
      fileName = args.thumbnailFileName;
    }
    errorName = checkFileForErrors({ url: downloadUrl, file }, options!);
  } catch (e) {
    errorName = FETCH_FILE_ERRORS.GENERAL;
  }

  if (FetchFileErrors[errorName as keyof typeof FetchFileErrors]) {
    updatePopupLog(
      {
        ...FetchFileErrors[errorName as keyof typeof FetchFileErrors](
          downloadUrl,
          options!,
          file,
        ),
      },
      tab,
    );
  }

  return {
    response,
    ...args,
    fileName,
    isValid: !errorName,
  };
}

export async function prepareDownloadingArgs(
  imageData: IImageFullData,
  options: IDownloadOptions,
) {
  const { saveNaming, saveFolder } = State.get();
  const pageRules = getPageRules(imageData.thumbnail.href);
  imageData.original.selector =
    options?.originalSelector || pageRules.originalSelector;

  const downloadUrl =
    imageData.original.url || (await getOriginalUrl(imageData));
    const folderPath =
    `${saveFolder ? saveFolder + "/" : ""}${options?.saveFolder || pageRules.saveFolder}/`.replace(
      /\/+/g,
      "/",
    );
  const fileExtension = extractExtension(downloadUrl);
  const thumbnailExtension =
    imageData.thumbnail.url && extractExtension(imageData.thumbnail.url);
  const name = getFileName(
    imageData,
    options?.fileNaming || pageRules.fileNaming || saveNaming,
  );
  const namePrefix = options?.prefix ? options.prefix : "";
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
  imageData.original.selector = imageData.original.selector || originalSelector;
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

export async function gatherAllThumbnails(options: IDownloadOptions) {
  const { id, url } = await getCurrentTab();

  if (!isScriptUsed(id, SCRIPTS.PAGE)) {
    await executeScript(id, SCRIPTS.PAGE);
    isScriptUsed(id, SCRIPTS.PAGE, true);
  }

  return Messages.gatherAllThumbnails(options, id);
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

  if (
    (urlsExclude.length &&
      urlsExclude.some((str: string) => url.indexOf(str) > -1)) ||
    (urlsInclude.length &&
      !urlsInclude.some((str: string) => url.indexOf(str) > -1))
  ) {
    return FETCH_FILE_ERRORS.URL;
  }

  if (file) {
    if (file.size > sizeMax || file.size < sizeMin) {
      return FETCH_FILE_ERRORS.SIZE;
    }

    if (
      (typesExclude.length &&
        typesExclude.some(
          (format: string) => file.type.indexOf(format) > -1,
        )) ||
      (typesInclude.length &&
        !typesInclude.some((format: string) => file.type.indexOf(format) > -1))
    ) {
      return FETCH_FILE_ERRORS.TYPE;
    }
  }
}
