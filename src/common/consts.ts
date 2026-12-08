export const EXTENSION_TECH_NAME = "clickloader";
export const EXTENSION_NAME = "Save on Click";

export const MAX_FILE_NAME = 100;

export const SCRIPTS = {
  PAGE: "/page-script.js",
  GATHER_ALL_THUMBNAILS: "/gather-all-thumbnails.js",
  GET_ORIGINAL_IMAGE_URL: "/get-original-url.js",
  SHOW_POPUP: "/show-popup.js",
  DOWNLOAD_ALL_AS_ARCHIVE: "/download-all-as-archive.js",
};

export const PAGES = {
  SETTINGS: "/options/options.html",
  IMAGES_GALLERY: "/images-gallery/index.html",
};

export const DELIMITER = {
  H: "\t",
  V: "\n",
};

export const DEFAULT_DOWNLOAD_SETTINGS = {
  isPreparingDownload: false,
  isPreparingGallery: false,
  asArchive: true,
  startingNumber: "",
  suffix: true,
  prefix: false,
  positionFrom: "",
  positionTo: "",
  typesExclude: "",
  typesInclude: "",
  originalHrefInclude: "",
  originalHrefExclude: "",
  thumbnailUrlsInclude: "",
  thumbnailUrlsExclude: "",
  urlsExclude: "",
  urlsInclude: "",
  sizeMin: "",
  sizeMax: "",
  thumbnailSelector: "",
  originalSelector: "",
  fileNaming: "Title",
  saveFolder: "",
  filenameLength: MAX_FILE_NAME,
};

export const DEFAULT_SPECIAL_RULES = {
  originalSelector: "",
  fileNaming: "Title",
  saveFolder: "",
  url: "",
  thumbnailSelector: "",
  isFocusOnTabRequired: false,
};

export const FETCH_FILE_ERRORS = {
  GENERAL: "General",
  TYPE: "Type",
  SIZE: "Size",
  URL: "Url",
}