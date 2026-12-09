import { FETCH_FILE_ERRORS, PAGES } from "@common/consts";

function noOriginalText(imageData: IImageFullData) {
  return [
    `Original image was not found at`,
    imageData.original.href,
    "Thumbnail will be saved instead",
    imageData.thumbnail.url,
  ];
}

function notMediaTip(imageData: IImageFullData) {
  return`The thumbnail link most likely points to a full HTML page. Try setting a CSS selector for an original image for that page`;
}

function wrongSelectorTip(imageData: IImageFullData) {
  return `Could not find a media element matching the provided CSS selector "${imageData.original.selector}" on the page`;
}

function noOriginalNotMedia(imageData: IImageFullData) {
  return {
    text: noOriginalText(imageData),
    subtext: { text: notMediaTip(imageData), link: PAGES.SETTINGS },
  };
}

function noOriginalWrongSelector(imageData: IImageFullData) {
  return {
    text: noOriginalText(imageData),
    subtext: { text: wrongSelectorTip(imageData), link: PAGES.SETTINGS },
  };
}

function notUsualThumbnail(url: string) {
  return {
    text: [`Seems like the thumbnail "${url}" cannot be downloaded because it has an unusual type`],
    subtext: { text: `To overcome this issue, try opening all pictures of the page in a separate tab`, link: PAGES.IMAGES_GALLERY }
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
    subtext: { text: `Try setting a CSS selector for a thumbnail for this page`, link: PAGES.SETTINGS },
  };
}

function galleryFromExtension () {
  return {
    text: [
      `Trying to open a gallery from an extension tab. It doesn't make sense.`,
    ],
  };
}

function notValidSize(
  { file, url }: { url: string; file?: Blob },
  { sizeMin, sizeMax }: IDownloadOptions,
  orderedNumber?: number,
) {
  return {
    text: [
      `File ${orderedNumber} skipped`,
      url,
      `Reason: unsuitable filesize ${file?.size} bytes. Required size is between ${sizeMin} and ${sizeMax}`,
    ],
  };
}

function notValidType(
  { file, url }: { url: string; file?: Blob },
  { typesExclude, typesInclude }: IDownloadOptions,
  orderedNumber?: number,
) {
  const ignoredTypesMessage = typesExclude.length
    ? `Ignored types: ${typesExclude}.`
    : "";
  const requiredTypesMessage = typesInclude.length
    ? `Required types: ${typesInclude}.`
    : "";

  return {
    text: [
      `File ${orderedNumber} skipped`,
      url,
      `Reason: unsuitable type "${file?.type}". ${ignoredTypesMessage} ${requiredTypesMessage}`,
    ],
  };
}

function notValidUrl(
  { url }: { url: string },
  { urlsInclude, urlsExclude }: IDownloadOptions,
  orderedNumber?: number,
) {
  const ignoredUrlsMessage = urlsExclude.length
    ? `Ignored url parts: "${urlsExclude}".`
    : "";
  const requiredUrlsMessage = urlsInclude.length
    ? `Required url parts: "${urlsInclude}".`
    : "";

  return {
    text: [
      `File ${orderedNumber} skipped`,
      url,
      `Reason: unsuitable URL. ${ignoredUrlsMessage} ${requiredUrlsMessage}`,
    ],
  };
}

function generalFetchError(
  { url }: { url: string },
  options: IDownloadOptions,
  orderedNumber?: number,
) {
  return {
    text: [`Unable to download ${orderedNumber} file. Network error`, url],
  };
}

export default {
  noOriginalNotMedia,
  noOriginalWrongSelector,
  noThumbnails,
  notValidSize,
  notValidType,
  generalFetchError,
  notValidUrl,
  galleryFromExtension,
  notUsualThumbnail
};

export const FetchFileErrors = {
  [FETCH_FILE_ERRORS.SIZE]: notValidSize,
  [FETCH_FILE_ERRORS.TYPE]: notValidType,
  [FETCH_FILE_ERRORS.GENERAL]: generalFetchError,
  [FETCH_FILE_ERRORS.URL]: notValidUrl,
};
