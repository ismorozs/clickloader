import { FETCH_FILE_ERRORS } from "./consts";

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

export function normalizeFolderName(string: string) {
  return string.replace(/\/+/g, "/").replace(/^\/|\/$/g, "");
}

export function isMediaResource(url: string, domainName: string) {
  return (
    (domainName.length && url.slice(domainName.length).split(".")[1]) ||
    url.split(".").length > 3
  );
}

export function extractOriginalFileName(url: string) {
  return url.split("/").slice(-1)[0].split(".")[0];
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
  return (
    strings.length && strings.some((s: string) => str && str.indexOf(s) > -1)
  );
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
    isIncluded(url, urlsExclude) ||
    (urlsInclude.length && !isIncluded(url, urlsInclude))
  ) {
    return FETCH_FILE_ERRORS.URL;
  }

  if (file) {
    if (file.size > sizeMax! || file.size < sizeMin!) {
      return FETCH_FILE_ERRORS.SIZE;
    }

    if (
      isIncluded(file.type, typesExclude) ||
      (typesInclude.length && !isIncluded(file.type, typesInclude))
    ) {
      return FETCH_FILE_ERRORS.TYPE;
    }
  }
}

export function isBackgroundTab(tab: ITab) {
  return (
    tab?.url?.startsWith("chrome-extension:") ||
    tab?.pendingUrl?.startsWith("chrome-extension:") ||
    tab?.url?.startsWith("moz-extension:") ||
    tab?.pendingUrl?.startsWith("moz-extension:") ||
    tab?.url.startsWith("about:blank")
  );
}
