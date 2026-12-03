const browser = require("webextension-polyfill");

import State from "@common/state";
import { SCRIPTS, IMAGES_GALLERY_URL } from "@common/consts";
import { executeScript, getCurrentTab } from "./helpers";
import ThrowError from './errors';
import {
  extractExtension,
  isHTTPUrl,
  getFileName,
  isValidUrl,
} from "@common/helpers";
import Messages, {
  MessageGatherAllThumbnails,
  MessagePopup,
} from "@common/messages";

const SETTINGS_PAGE_URL = "/options/options.html";

export async function runUserScript(currentTab?: ITab) {
  const { active, saveMethod, tabs } = State.get();
  const { id, url } = currentTab || await getCurrentTab();

  if (!isHTTPUrl(url)) {
    return;
  }

  const tab = tabs[id];
  if (!tab) {
    if (!active) {
      return false;
    }

    await executeScript(id, SCRIPTS.PAGE);
  }

  if (tab && tab.active === active && tab.saveMethod === saveMethod) {
    return;
  }

  await Messages.switchClickHandler({ active, saveMethod });
  tabs[id] = { ...tab, active, saveMethod };
  await State.set({ tabs });
}

export async function saveContent(data: IMessageSaveContent) {
  const { thumbnail, original, forceOriginal } = data;
  const { saveNaming, saveFolder, tryOriginal } = State.get();
  const [, , , S_NAMING, S_FOLDER_NAME] = State.getSpecialRule(thumbnail.href);

  let originalUrl = original.url;

  if (
    (tryOriginal || forceOriginal) &&
    !original.url &&
    isValidUrl(original.href)
  ) {
    originalUrl = await getOriginalUrl(data);
  }

  const folderPath = `${saveFolder ? saveFolder + "/" : ""}${S_FOLDER_NAME}/`.replace(/\/+/g, "/");
  const downloadUrl = originalUrl || thumbnail.url;
  const fileExtension = extractExtension(downloadUrl);
  const [name] = getFileName(data, S_NAMING || saveNaming);
  const fileName = `${folderPath}${name}.${fileExtension}`;

  try {
    const downloadId = await download(downloadUrl, fileName);
    const [{ mime }] = await browser.downloads.search({ id: downloadId });
    if (mime.startsWith("text")) {
      throw Error;
    }
  } catch (e) {
    ThrowError.noOriginalWrongMedia(data);
    await download(thumbnail.url, fileName);
  }
}

export async function saveAllOriginalImagesRaw(
  message: IMessageDownloadAllImagesRaw,
) {
  const { imagesData, downloadTab } = message
    ? message
    : {
        imagesData: await updateAllOriginalUrls(await gatherAllThumbnails()),
        downloadTab: await getCurrentTab(),
      };

  State.set({ isDownloadingInProgress: true });

  await executeScript(downloadTab.id, SCRIPTS.SHOW_DOWNLOAD_POPUP);
  await MessagePopup.build({ totalCount: imagesData.length }, downloadTab.id);

  for (let i = 0; i < imagesData.length; i++) {
    const { isDownloadingInProgress } = State.get();
    const imageData = imagesData[i];

    if (isDownloadingInProgress) {
      await saveContent({ ...imageData, forceOriginal: true });
      await MessagePopup.updateProgress(
        { count: i + 1, href: imageData.original.href },
        downloadTab.id,
      );
    }
  }
  await MessagePopup.updateProgress({ count: 0 }, downloadTab.id);
  State.set({ isDownloadingInProgress: false });
}

export async function saveAllOriginalImagesAsArchive (
  message: IMessageDownloadAllImagesRaw,
) {
  const { imagesData, downloadTab } = message
    ? message
    : {
        imagesData: await updateAllOriginalUrls(await gatherAllThumbnails()),
        downloadTab: await getCurrentTab(),
      };

  
}

async function download(url: string, filename: string) {
  return browser.downloads.download({ url, saveAs: false, filename });
}

async function getOriginalUrl(imageData: IImageFullData) {
  const [, , originalSelector, , , isFocusOnTabRequired] = State.getSpecialRule(imageData.original.href);
  const { id } = await getCurrentTab();

  let originalUrl;

  if (originalSelector) {
    try {
      var newTab = await browser.tabs.create({
        url: imageData.original.href,
        active: !!isFocusOnTabRequired,
      });
      await executeScript(newTab.id, SCRIPTS.GET_ORIGINAL_IMAGE_URL);
      originalUrl = await Messages.getOriginalImageUrl(
        originalSelector,
        newTab.id,
      );
      
      if (!originalUrl) {
        ThrowError.noOriginalWrongSelector(imageData, originalSelector);
        return imageData.original.url;
      }

      if (isFocusOnTabRequired) {
        browser.tabs.update(id, { active: true });
      }
      browser.tabs.remove([newTab.id]);
    } catch (e) {
      originalUrl = imageData.thumbnail.url;
      ThrowError.noOriginalWrongSelector(imageData, originalSelector);
    }
  } else {
    originalUrl = imageData.original.href;
  }

  return originalUrl;
}

async function updateAllOriginalUrls(
  imagesData: IImageFullData[],
  forceUpdate?: boolean,
) {
  for (let i = 0; i < imagesData.length; i++) {
    const { original } = imagesData[i];
    if (!original.url || forceUpdate) {
      original.url = await getOriginalUrl(imagesData[i]);
    }
  }

  return imagesData;
}

export function openSettings() {
  browser.tabs.create({ active: true, url: SETTINGS_PAGE_URL });
}

async function gatherAllThumbnails() {
  const { id, url } = await getCurrentTab();
  const [, thumbnailSelector] = State.getSpecialRule(url);
  await executeScript(id, SCRIPTS.GATHER_ALL_THUMBNAILS);
  return MessageGatherAllThumbnails({ thumbnailSelector });
}

export async function openGalleryPage() {
  const imagesTab = await getCurrentTab();
  const imagesData = await gatherAllThumbnails();
  
  const galleryTab = await browser.tabs.create({
    active: true,
    url: IMAGES_GALLERY_URL,
  });

  Messages.setupGallery({ imagesTab, imagesData }, galleryTab.id);
}
