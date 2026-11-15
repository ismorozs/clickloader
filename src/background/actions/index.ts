const browser = require("webextension-polyfill");

import State from "@common/state";
import {
  SCRIPTS,
  IMAGES_GALLERY_URL,
} from "@common/consts";
import { executeScript, getCurrentTab } from "../helpers";
import {
  extractExtension,
  isHTTPUrl,
  getFileName,
  isValidUrl,
} from "@common/helpers";
import Messages, { MessageGatherAllThumbnails } from '@common/messages'
import { sendOriginalNotFoundError } from "./error";

const SETTINGS_PAGE_URL = "/options/options.html";

export async function runUserScript() {
  const { active, saveMethod, tabs } = State.get();
  const { id, url } = await getCurrentTab();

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

  if (!tab || tab.active !== active || tab.saveMethod !== saveMethod) {
    Messages.switchClickHandler({ active, saveMethod });
  }

  tabs[id] = { ...tab, active, saveMethod };
  State.set({ tabs });
}

export async function saveContent(data: IMessageSaveContent) {
  const { thumbnail, original, forceOriginal } = data;
  const { saveNaming, saveFolder, tryOriginal, specialRules } = State.get();
  const [, , , S_NAMING, S_FOLDER_NAME] = getSpecialRule(thumbnail.href, specialRules);

  let originalUrl = original.url;

  if ((tryOriginal || forceOriginal) && !original.url && isValidUrl(original.href)) {
    originalUrl = await getOriginalUrl(original.href)
  }

  const folderPath = `${saveFolder}/${S_FOLDER_NAME}/`.replace(/\/+/g, "/");
  const downloadUrl = originalUrl || thumbnail.url;
  const fileExtension = extractExtension(downloadUrl);
  const [name] = getFileName(data, S_NAMING || saveNaming);
  const fileName = `${folderPath}${name}.${fileExtension}`;

  try {
    await download(downloadUrl, fileName);
  } catch (e) {
    await download(thumbnail.url, fileName);
  }
}

// export async function saveAllOriginalImagesRaw(message) {
//   State.set({ isDownloadingInProgress: true });

//   for (let i = 0; i < message.urls.length; i++) {
//     const { isDownloadingInProgress } = State.get();
//     const { thumbUrl, originalHref, isPreloaded } = message.urls[i];

//     if (isDownloadingInProgress) {
//       await saveContent({
//         ...message,
//         thumbUrl,
//         originalHref,
//         type: MESSAGES.SAVE_CONTENT,
//         isPreloaded,
//         isFromGallery: true,
//         tabId: message.tabId,
//       });
//       await sendDownloadingProgress(
//         message.tabId,
//         i + 1,
//         `${DOWNLOAD_STATUS.DOWNLAODING}${originalHref}`,
//       );
//     }
//   }
//   sendDownloadingProgress(message.tabId, 0);
//   State.set({ isDownloadingInProgress: false });
// }

// export async function stopDownloading() {
//   State.set({ isDownloadingInProgress: false });
//   const tab = await getCurrentTab();
//   sendDownloadingProgress(tab.id, 0);
// }

// export async function sendDownloadingProgress(tabId, count, filename) {
//   await browser.tabs.sendMessage(tabId, {
//     type: MESSAGES.RECEIVE_DOWNLOADING_PROGRESS,
//     count,
//     filename,
//   });
// }

async function download(url: string, filename: string) {
  await browser.downloads.download({ url, saveAs: false, filename });
}

export async function getOriginalUrl(originalHref: string) {
  const { specialRules } = State.get();
  const [, , S_ORIGINAL_SELECTOR, , , S_FOCUS_REQUIRED] = getSpecialRule(originalHref, specialRules);
  const { id } = await getCurrentTab();

  let originalUrl;

  console.log(S_ORIGINAL_SELECTOR, S_FOCUS_REQUIRED)

  if (S_ORIGINAL_SELECTOR) {
    try {
      var newTab = await browser.tabs.create({ url: originalHref, active: false });
      await executeScript(newTab.id, SCRIPTS.GET_ORIGINAL_IMAGE_URL);
      originalUrl = await Messages.getOriginalImageUrl(S_ORIGINAL_SELECTOR, newTab.id);
      console.log(originalUrl)
    } catch (e) {
      originalUrl = originalHref;
      console.error(e);
    } finally {
      console.log(1)
      if (S_FOCUS_REQUIRED) {
        browser.tabs.update(id, { active: true });
      }
      console.log(2)
      browser.tabs.remove([newTab.id]);
      console.log(3)
    }
  } else {
    originalUrl = originalHref;
  }

  return originalUrl;
}

export function getSpecialRule(url: string, specialRules: string[]) {
  for (const params of specialRules) {
    if (url.startsWith(params[0])) {
      return params;
    }
  }

  return [];
}

export function openSettings() {
  browser.tabs.create({ active: true, url: SETTINGS_PAGE_URL });
}

async function gatherAllThumbnails () {
  const { id, url } = await getCurrentTab();
  const { specialRules } = State.get();
  const [, thumbnailSelector] = getSpecialRule(url, specialRules);
  await executeScript(id, SCRIPTS.GATHER_ALL_THUMBNAILS);
  return MessageGatherAllThumbnails.gatherAllThumbnails({ thumbnailSelector });
}

export async function openGalleryPage () {
  const imagesTab = await getCurrentTab();
  const imagesData = await gatherAllThumbnails();
  
  await browser.tabs.create({
    active: true,
    url: IMAGES_GALLERY_URL,
  });

  Messages.setupGallery({ imagesTab, imagesData });
}