function noOriginalText (imageData: IImageFullData) {
  return [`Original image was not found on`, imageData.original.href, "Thumbnail will be saved instead", imageData.thumbnail.url];
}

function notMediaTip (imageData: IImageFullData) {
  return [`The thumbnail link most likely points to a full HTML page. Try setting a CSS selector for an original image on that page`]
}

function wrongSelectorTip (imageData: IImageFullData) {
  return [`Could not find a media element matching the provided CSS selector "${imageData.original.selector}" on the page`]
}

function noOriginalNotMedia (imageData: IImageFullData) {
  return {
    text: noOriginalText(imageData),
    subtext: notMediaTip(imageData),
  };
}

function noOriginalWrongSelector (imageData: IImageFullData) {
  return {
    text: noOriginalText(imageData),
    subtext: wrongSelectorTip(imageData),
  }
}

export default {
  noOriginalNotMedia,
  noOriginalWrongSelector
}