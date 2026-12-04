const browser = require("webextension-polyfill/dist/browser-polyfill.min");

// import { EXTRACTION_REASON, MESSAGES } from "../common/consts";
// import { downloadAllAsArchive } from "../page/scripts/download-all-as-archive";
import { createElement, emptyNode, hasClass, setupEventHandler } from "../common/markup";
import { isMediaResource, isVideo } from "../common/helpers";
// import Popup from "../page/ui/download-popup";

const PAGE_TITLE = document.querySelector(".pageTitle");
const PAGE_URL = document.querySelector(".pageUrl");
const IMAGES_COUNT = document.querySelector('.totalCount');
const DOWNLOAD_ALL = document.querySelector('.downloadAll');
const DOWNLOAD_ALL_AS_ARCHIVE = document.querySelector('.downloadAllAsArchive');
const IMAGES = document.querySelector(".images");
const LAYOVER = document.querySelector(".layover");
const BIG_IMAGE = document.querySelector(".bigImage");
const POPUP_CONTAINER = document.querySelector(".popupContainer");
const NO_THUMB_WARNING = document.querySelector('.noThumbWarning');
const NO_IMAGE_WARNING = document.querySelector('.noImageWarning');
const ORIGINAL_IMAGE_URL = document.querySelector('.originalImageUrl');
const DOWNLOAD_THUMBNAIL_BUTTON = document.querySelector('.loadThumbnail');
const SMALL_THUMBNAIL = document.querySelector('.smallThumbnail');
const OPEN_SETTINGS_BUTTON = document.querySelector('.openSettings');

browser.runtime.sendMessage({
  type: MESSAGES.IMAGES_GALLERY_COMPLETED,
});

browser.runtime.onMessage.addListener(onMessage);

function onMessage(message) {
  switch (message.type) {
    case MESSAGES.RECEIVE_IMAGES_URLS:
      buildPage(message);
      break;
    case MESSAGES.RECEIVE_ORIGINAL_IMAGE_URL:
      updateOriginalUrl(message);
      break;
    case MESSAGES.RECEIVE_DOWNLOADING_PROGRESS:
      updateTotalDownloadCount(message);
      break;
    case MESSAGES.RECEIVE_PRELOADED_IMAGES_URLS:
      downloadAllAsArchive(message);
      break;
  }
}

setupEventHandler(IMAGES, "click", handleImage);
setupEventHandler(LAYOVER, "click", switchLayover);
setupEventHandler(BIG_IMAGE, "click", switchLayover);
setupEventHandler(BIG_IMAGE, "load", () => BIG_IMAGE.classList.add("show"));
setupEventHandler(DOWNLOAD_ALL, "click", downloadAllImages);
setupEventHandler(DOWNLOAD_ALL_AS_ARCHIVE, "click", prepareDownloadAllAsArchive);
setupEventHandler(DOWNLOAD_THUMBNAIL_BUTTON, "click", downloadThumbnail);
setupEventHandler(OPEN_SETTINGS_BUTTON, "click", openSettings);

function buildPage (message) {
  window.__PAGE_DATA = message;
  NO_THUMB_WARNING.classList.remove("show");
  emptyNode(IMAGES);
  const { title, href, urls, isNoThumbs } = message;
  document.title = `All images for ${title}`;
  PAGE_TITLE.textContent = title;
  PAGE_URL.textContent = href;
  IMAGES_COUNT.textContent = message.urls.length;

  if (isNoThumbs) {
    NO_THUMB_WARNING.classList.add("show");
    return;
  }

  urls.forEach(({ thumbUrl, originalHref }) => {
    const card = createElement("div", "", ["card"]);
    const img = createElement("img", thumbUrl, ["image"]);
    img.dataset.originalHref = originalHref;

    if (originalHref && isVideo(originalHref)) {
      img.classList.add("video");
    }

    const downloadButton = createElement("button", "", ["download"]);
    downloadButton.title = "Download";
    downloadButton.dataset.originalHref = originalHref;
    downloadButton.dataset.title = message.title;
    downloadButton.dataset.href = message.href;
    downloadButton.dataset.thumbUrl = thumbUrl;

    card.appendChild(img);
    card.appendChild(downloadButton);
    IMAGES.appendChild(card);
  });
}

function handleImage (e) {
  e.stopPropagation();

  if (hasClass(e.target, "download")) {
    downloadImage(e);
    return;
  }

  if (hasClass(e.target, "image")) {
    showOriginal(e);
    return;
  }
}

async function downloadImage (e) {
  const { specialRule, origin } = window.__PAGE_DATA;
  const { href, thumbUrl, title  } = e.target.dataset;
  const { isPreloaded, originalHref } = getPictureData(thumbUrl);

  if (originalHref && !isMediaResource(originalHref, specialRule[0] || origin) && isPreloaded) {
    switchLayover();
    onShowingOriginalError(originalHref, thumbUrl);
    return;
  }

  browser.runtime.sendMessage({
    type: MESSAGES.RECEIVE_ORIGINAL_URL,
    title,
    originalHref,
    href,
    thumbUrl,
    isFromGallery: true,
    reason: EXTRACTION_REASON.DOWNLOAD,
  });
}

async function showOriginal(e) {
  switchLayover(e);

  const { title, href, tabId } = window.__PAGE_DATA;
  const { originalHref } = e.target.dataset;
  const { isPreloaded, originalUrl, thumbUrl } = getPictureData(e.target.src);

  if (isPreloaded) {
    updateBigPicture(originalUrl, thumbUrl);
    return;
  }

  browser.runtime.sendMessage({
    type: MESSAGES.GET_IMAGE_URL_FOR_GALLERY,
    tabId,
    title,
    originalHref,
    href,
    thumbUrl,
    reason: EXTRACTION_REASON.GET_ORIGINAL_URL,
  });
}

async function downloadAllImages () {
  const { title, href, urls, tabId } = window.__PAGE_DATA;

  Popup.build(window.__PAGE_DATA.urls.length);

  browser.runtime.sendMessage({
    type: MESSAGES.SAVE_ALL_CONTENT_RAW,
    title,
    href,
    urls,
    tabId,
  }); 
}

function switchLayover () {
  LAYOVER.classList.toggle("show");
  BIG_IMAGE.classList.remove("show");
  POPUP_CONTAINER.classList.toggle("show");
  NO_IMAGE_WARNING.classList.remove("show");
}

function updateOriginalUrl (message) {
  const item = window.__PAGE_DATA.urls.find((el) => el.originalHref === message.originalHref);
  item.originalUrl = message.originalUrl;
  item.originalHref = message.originalUrl;
  item.isPreloaded = true;
  updateBigPicture(message.originalUrl, item.thumbUrl);
}

function updateBigPicture (originalUrl, thumbUrl) {
  const { specialRule, origin } = window.__PAGE_DATA;
  BIG_IMAGE.style.maxHeight = `${window.innerHeight}px`;
  BIG_IMAGE.src =
    originalUrl && isMediaResource(originalUrl, specialRule[0] || origin)
      ? originalUrl
      : thumbUrl;
}

function getPictureData (thumbUrl) {
  const item = window.__PAGE_DATA.urls.find((url) => url.thumbUrl === thumbUrl);

  return item || {};
}

function updateTotalDownloadCount ({ count, filename }) {
 Popup.update(count, filename);
}

async function prepareDownloadAllAsArchive () {
  const { urls, tabId } = window.__PAGE_DATA;
  
  Popup.build(window.__PAGE_DATA.urls.length);

  browser.runtime.sendMessage({
    type: MESSAGES.GET_ALL_IMAGES_URLS_FOR_GALLERY,
    urls,
    tabId,
    reason: EXTRACTION_REASON.COLLECT_ORIGINAL_URLS,
  });
}

function onShowingOriginalError (url, thumbUrl) {
  ORIGINAL_IMAGE_URL.textContent = url;
  ORIGINAL_IMAGE_URL.href = url;
  SMALL_THUMBNAIL.src = thumbUrl;
  DOWNLOAD_THUMBNAIL_BUTTON.dataset.thumbUrl = thumbUrl;
  NO_IMAGE_WARNING.classList.add("show");
}

function downloadThumbnail (e) {
  e.stopPropagation();
  const { title, href } = window.__PAGE_DATA;

  browser.runtime.sendMessage({
    type: MESSAGES.RECEIVE_ORIGINAL_URL,
    title,
    href,
    thumbUrl: e.target.dataset.thumbUrl,
    reason: EXTRACTION_REASON.DOWNLOAD,
  });
}

function openSettings () {
  browser.runtime.sendMessage({ type: MESSAGES.OPEN_SETTINGS });
}
