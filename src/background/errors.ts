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
    `The thumbnail link most likely points to a full HTML page. Try setting a CSS selector for an original image on that page`,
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

function notValidSize(file: Blob, url: string, { sizeMin, sizeMax, prefix }: IDownloadOptions) {
  return {
    text: [`File ${prefix} ignored`, url, `Reason: unsuitable filesize ${file.size} bytes. Required size is between ${sizeMin} and ${sizeMax}`]
  }
}

function notValidType(file: Blob, url: string, { typesExclude, typesInclude, prefix }: IDownloadOptions) {
  const ignoredTypesMessage = typesExclude.length ? `Ignored types "${typesExclude}".` : "";
  const requiredTypesMessage = typesInclude.length ? `Required types "${typesInclude}".` : "";

  return {
    text: [`File ${prefix} ignored`, url, `Reason: unsuitable type "${file.type}". ${ignoredTypesMessage} ${requiredTypesMessage}`]
  }
}

export default {
  noOriginalNotMedia,
  noOriginalWrongSelector,
  notValidSize,
  notValidType,
};
