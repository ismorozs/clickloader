function noOriginalText (imageData: IImageFullData) {
  return `Wasn't able to find the original image url at ${imageData.original.href} page.`;
}

function thumbnailSavedText (imageData: IImageFullData) {
  return `Thumbnail ${imageData.thumbnail.url} will be saved instead.`;
}

function noOriginalWrongMedia (imageData: IImageFullData) {
  console.error(`
    ${noOriginalText(imageData)}
    Most likely ${imageData.original.href} refers to a full-flegged HTML page. Try setting a CSS selector for an original image for this website in the settings.
    ${thumbnailSavedText(imageData)}`);
}

function noOriginalWrongSelector (imageData: IImageFullData, originalSelector: string) {
  console.error(`
    ${noOriginalText(imageData)}
    Provided CSS selector "${originalSelector}" for an original image wans't found at ${imageData.original.href} page.
    ${thumbnailSavedText(imageData)}`)
}

export default {
  noOriginalWrongMedia,
  noOriginalWrongSelector
}