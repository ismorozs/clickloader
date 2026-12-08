import State from "./state";
import { MAX_FILE_NAME } from "./consts";
import { getPageRules } from "./state";

export const DOWNLOAD_SETTINGS_NORMALIZE_FN = {
  startingNumber: downloadOptionToNumber,
  positionFrom: downloadOptionToNumber,
  positionTo: downloadOptionToMaxNumber,
  sizeMin: downloadOptionToNumber,
  sizeMax: downloadOptionToMaxNumber,
  typesInclude: downloadOptionSplit,
  typesExclude: downloadOptionSplit,
  urlsInclude: downloadOptionSplit,
  urlsExclude: downloadOptionSplit,
  thumbnailUrlsExclude: downloadOptionSplit,
  thumbnailUrlsInclude: downloadOptionSplit,
  originalHrefExclude: downloadOptionSplit,
  originalHrefInclude: downloadOptionSplit,
  filenameLength: downloadOptionToNumber,
};

export function removeForbiddenCharacters(str: string) {
  const regexpStr = ['[\\\\\?%*:|"<>', "\\/", "\\.", "]"].join("");

  const regexp = new RegExp(regexpStr, "g");
  return str.replace(regexp, "_");
}

export function isHTTPUrl(url: string) {
  return isValidUrl(url) && url.indexOf("http") === 0;
}

export function extractExtension(url: string) {
  return url.split(".").slice(-1)[0].split("?")[0].split("/")[0];
}

export function isVideo(url: string) {
  const extension = extractExtension(url);

  return ["mp4", "webm", "mov"].includes(extension);
}

export function isValidUrl(url: string) {
  return url && url !== null && url.length && url !== "null";
}

export function createSafeFolderName(string: string) {
  let folderName = removeForbiddenCharacters(string)
    .replace(/\/+/g, "/")
    .replace(/^\/|\/$/g, "");

  return folderName;
}

export function isMediaResource(url: string, domainName: string) {
  return (
    (domainName.length && url.slice(domainName.length).split(".")[1]) ||
    url.split(".").length > 3
  );
}

function extractOriginalFileName(url: string) {
  return url.split("/").slice(-1)[0].split(".")[0];
}

export function getFileName(
  pictureData: IImageFullData,
  options: IDownloadOptions,
) {
  const defaultRules = State.get();
  const { thumbnail, original, orderedNumber, downloadUrl } = pictureData;
  const pageRules = getPageRules(thumbnail.href);
  const { suffix, prefix, filenameLength } = options || {};

  const fileNaming =
    options?.fileNaming || pageRules.fileNaming || defaultRules.fileNaming;

  const longName =
    fileNaming === "URL"
      ? thumbnail.href
      : fileNaming === "Original"
        ? extractOriginalFileName(original.url || original.href)
        : thumbnail.title;

  const prefixText =
    fileNaming !== "Original" ? (prefix ? `${orderedNumber}. ` : "") : "";
  const nameEnding =
    fileNaming !== "Original" ? (suffix ? ` (${orderedNumber})` : "") : "";
  const name = removeForbiddenCharacters(longName).substring(
    0,
    filenameLength || MAX_FILE_NAME,
  );
  const folderPath =
    `${defaultRules.saveFolder ? defaultRules.saveFolder + "/" : ""}${options?.saveFolder || pageRules.saveFolder}/`.replace(
      /\/+/g,
      "/",
    );
  const fileExtension = extractExtension(downloadUrl);
  const filename = `${prefixText}${name}${nameEnding}.${fileExtension}`;

  return { name, filename, folderPath };
}

export function downloadOptionToNumber(str: string) {
  return +str ? +str : 1;
}

export function downloadOptionToMaxNumber(str: string) {
  const number = downloadOptionToNumber(str);
  return number === 1 ? Number.MAX_SAFE_INTEGER : number;
}

export function downloadOptionSplit(str: string) {
  return str
    .split(/ |,/)
    .map((el) => el.replace(/ /g, ""))
    .filter((el) => el);
}

export function normalizeDownloadOptions(options: IDownloadOptions) {
  const newOptions = {} as IDownloadOptions;

  for (const [key, value] of Object.entries(options)) {
    if (
      DOWNLOAD_SETTINGS_NORMALIZE_FN[
        key as keyof typeof DOWNLOAD_SETTINGS_NORMALIZE_FN
      ]
    ) {
      newOptions[key as keyof IDownloadOptions] =
        DOWNLOAD_SETTINGS_NORMALIZE_FN[
          key as keyof typeof DOWNLOAD_SETTINGS_NORMALIZE_FN
        ](value);
    }
  }

  return { ...options, ...newOptions };
}

export function formatTime(timestamp: number) {
  const date = new Date(timestamp);
  return `${padZero(date.getHours())}:${padZero(date.getMinutes())}:${padZero(date.getSeconds())}`;
}

export function padZero(num: number) {
  return num < 10 ? `0${num}` : num;
}

export function isIncluded(str: string, strings: string[]) {
  return strings.length && strings.some((s: string) => str && str.indexOf(s) > -1);
}

export function combine (newObj: Record<string, any>, prevObj: Record<string, any> = {}) {
  for (const [key, value] of Object.entries(newObj)) {
    if (Array.isArray(value)) {
      newObj[key] = [...newObj[key], ...prevObj?.[key]];
    }
  }

  return newObj;
}