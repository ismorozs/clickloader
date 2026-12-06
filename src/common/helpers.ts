import { MAX_FILE_NAME } from "./consts";

export const DOWNLOAD_SETTINGS_NORMALIZE_FN = {
  startPrefix: downloadOptionToNumber,
  positionFrom: downloadOptionToNumber,
  positionTo: downloadOptionToMaxNumber,
  sizeMin: downloadOptionToNumber,
  sizeMax: downloadOptionToMaxNumber,
  typesInclude: downloadOptionSplit,
  typesExclude: downloadOptionSplit,
  urlsInclude: downloadOptionSplit,
  urlsExclude: downloadOptionSplit,
};

export function removeForbiddenCharacters(str: string) {
  const regexpStr = ['[\\\\\?%*:|"<>', "\\/", "\\.", "]"].join("");

  const regexp = new RegExp(regexpStr, "g");
  return str.replace(regexp, "_");
}

export function isHTTPUrl(url: string) {
  return url.indexOf("http") === 0;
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
  naming: string,
  { ending, prefix }: { ending?: string; prefix?: string } = {},
) {
  const { thumbnail, original } = pictureData;

  const name =
    naming === "URL"
      ? thumbnail.href
      : naming === "Original"
        ? extractOriginalFileName(original.url || original.href)
        : thumbnail.title;

  const nameEnding = naming !== "Original" && ending ? ending : "";

  return `${removeForbiddenCharacters(name).substring(0, MAX_FILE_NAME)}${nameEnding}`;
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

  return newOptions;
}

export function formatTime(timestamp: number) {
  const date = new Date(timestamp);
  return `${padZero(date.getHours())}:${padZero(date.getMinutes())}:${padZero(date.getSeconds())}`;
}

export function padZero(num: number) {
  return num < 10 ? `0${num}` : num;
}
