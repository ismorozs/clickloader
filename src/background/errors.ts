import { FETCH_FILE_ERRORS } from "@common/consts";

function noOriginalText(imageData: IImageFullData) {
  return [
    `Original image was not found at`,
    imageData.original.href,
    "Thumbnail will be saved instead",
    imageData.thumbnail.url,
  ];
}

function notMediaTip(imageData: IImageFullData) {
  return [
    `The thumbnail link most likely points to a full HTML page. Try setting a CSS selector for an original image for that page`,
  ];
}

function wrongSelectorTip(imageData: IImageFullData) {
  return [
    `Could not find a media element matching the provided CSS selector "${imageData.original.selector}" on the page`,
  ];
}

function noOriginalNotMedia(imageData: IImageFullData) {
  return {
    text: noOriginalText(imageData),
    subtext: notMediaTip(imageData),
  };
}

function noOriginalWrongSelector(imageData: IImageFullData) {
  return {
    text: noOriginalText(imageData),
    subtext: wrongSelectorTip(imageData),
  };
}

function noThumbnails(tab: ITab, { thumbnailSelector }: IDownloadOptions) {
  const thumbnailSelectorText = thumbnailSelector || "[src]";
  return {
    text: [
      `No thumbnails found at`,
      tab.url,
      `Could not find thumbnails matching the provided CSS selector "${thumbnailSelectorText}" on the page`,
    ],
    subtext: [`Try setting a CSS selector for a thumbnail for this page`],
  };
}

function notValidSize(
  imageData: IImageFullData,
  { sizeMin, sizeMax }: IDownloadOptions,
  file?: Blob,
) {
  return {
    text: [
      `File ${imageData.orderedNumber} skipped`,
      imageData.downloadUrl,
      `Reason: unsuitable filesize ${file?.size} bytes. Required size is between ${sizeMin} and ${sizeMax}`,
    ],
  };
}

function notValidType(
  imageData: IImageFullData,
  { typesExclude, typesInclude }: IDownloadOptions,
  file?: Blob,
) {
  const ignoredTypesMessage = typesExclude.length
    ? `Ignored types: ${typesExclude}.`
    : "";
  const requiredTypesMessage = typesInclude.length
    ? `Required types: ${typesInclude}.`
    : "";

  return {
    text: [
      `File ${imageData.orderedNumber} skipped`,
      imageData.downloadUrl,
      `Reason: unsuitable type "${file?.type}". ${ignoredTypesMessage} ${requiredTypesMessage}`,
    ],
  };
}

function notValidUrl(
  imageData: IImageFullData,
  { urlsInclude, urlsExclude }: IDownloadOptions,
) {
  const ignoredUrlsMessage = urlsExclude.length
    ? `Ignored url parts: "${urlsExclude}".`
    : "";
  const requiredUrlsMessage = urlsInclude.length
    ? `Required url parts: "${urlsInclude}".`
    : "";

  return {
    text: [
      `File ${imageData.orderedNumber} skipped`,
      imageData.downloadUrl,
      `Reason: unsuitable URL. ${ignoredUrlsMessage} ${requiredUrlsMessage}`,
    ],
  };
}

function generalFetchError(imageData: IImageFullData) {
  return {
    text: [
      `Unable to download resource. Network error`,
      imageData.downloadUrl,
    ],
  };
}

export default {
  noOriginalNotMedia,
  noOriginalWrongSelector,
  noThumbnails,
  notValidSize,
  notValidType,
};

export const FetchFileErrors = {
  [FETCH_FILE_ERRORS.SIZE]: notValidSize,
  [FETCH_FILE_ERRORS.TYPE]: notValidType,
  [FETCH_FILE_ERRORS.GENERAL]: generalFetchError,
  [FETCH_FILE_ERRORS.URL]: notValidUrl,
};
