const browser = require('webextension-polyfill');

import { MAX_FILE_NAME } from "./consts";

export function removeForbiddenCharacters (str: string) {
  const regexpStr = [
    '[\\\\\?%*:|"<>',
    '\\/' , '\\.',
    ']'
  ].join('');

  const regexp = new RegExp(regexpStr, 'g');
  return str.replace(regexp, '_');
}

export function isHTTPUrl (url: string) {
  return url.indexOf('http') === 0;
}

export function extractExtension (url: string) {
  return url.split(".").slice(-1)[0].split("?")[0].split("/")[0];
}

export function isVideo (url: string) {
  const extension = extractExtension(url);

  return ["mp4", "webm", "mov"].includes(extension);
}

export function isValidUrl (url: string) {
  return url && url !== null && url.length && url !== "null";
}

export function createSafeFolderName (string: string) {
  let folderName = removeForbiddenCharacters(string)
    .replace(/\/+/g, "/")
    .replace(/^\/|\/$/g, "");

  return folderName;
}

export function isMediaResource (url: string, domainName: string) {
  return domainName.length && url.slice(domainName.length).split(".")[1] || url.split(".").length > 3;
}

function extractOriginalFileName (url: string) {
  return url.split("/").slice(-1)[0].split(".")[0];
}

export function getFileName (pictureData: IImageFullData, naming: string, idx?: number) {
  const { thumbnail, original } = pictureData;

  const downloadUrl =
      original.url && isMediaResource(original.url, origin)
        ? original.url
        : thumbnail.url;

  const name =
    naming === "URL"
      ? thumbnail.href
      : naming === "Original"
        ? extractOriginalFileName(original.url || original.href)
        : thumbnail.title;

  const number = naming !== "Original" && idx ? ` (${idx})` : "";

  const fileName = `${removeForbiddenCharacters(name).substring(0, MAX_FILE_NAME)}${number}`;

  return [fileName, downloadUrl];
}

export function extractKeys (obj: Record<string, unknown>, keys: string[]) {
  const newObj = {} as Record<string, unknown>;

  for (let key in obj) {
    if (keys.includes(key)) {
      newObj[key] = obj[key];
    }
  }

  return newObj;
}
