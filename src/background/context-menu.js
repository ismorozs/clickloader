const browser = require("webextension-polyfill");
import createContextMenu from "webextension-contextmenu";

import { COLLECTING_REASON } from "../shared/consts";
import State from "../shared/state";
import { runUserScript, openSettings } from "./actions";
import { prepareForGalleryPage } from "./actions/gallery";

const EVENT_MEANINGS = {
  contextmenu: "Right-click",
  mousedown: "Shift + Left-click",
  dblclick: "Double-click",
};

const TRY_ORIGINAL_STATES = ["Disabled", "Download original"];
const NAMING_STATES = ["Title", "URL", "Original"];
const DOWNLOAD_ALL_OPTIONS = ["Raw", "As archive"];

const TITLE = {
  MAIN: (isActive, isTryOriginal) =>
    `Save on Click ${isActive ? "(active)" : ""} ${isTryOriginal ? "(+)" : ""}`,
  SWITCH: (isActive) => (isActive ? "Disable" : "Enable"),
  FOLDER_SUBMENU: (currentFolder) => "Save folder: /" + currentFolder,
  METHOD_SUBMENU: (currentMethod) =>
    "Save method: " + EVENT_MEANINGS[currentMethod],
  NAMING_SUBMENU: (currentNaming) => `Save naming: ${currentNaming}`,
  DOWNLOAD_ALL_SUBMENU: "Download all from the page",
  TRY_DOWNLOAD_ORIGINAL: (isTryOriginal) =>
    `Try download original ${isTryOriginal ? "(+)" : ""}`,
  SHOW_PICTURES_GALERY: "Show page pictures",
  SETTINGS: "Settings",
};

function separator(str) {
  return `${Date.now()}${str}`;
}

export async function setupContextMenu({
  active,
  saveFolders,
  saveFolder,
  saveMethod,
  saveNaming,
  tryOriginal,
}) {
  const tryOriginalSubmenu = Object.fromEntries(
    TRY_ORIGINAL_STATES.map((title, i) => [
      title,
      [
        (i === 0 && !tryOriginal) || (i === 1 && tryOriginal) ? [true] : [],
        changeTryDownloadOriginal.bind(null, !!i),
      ],
    ]),
  );

  const saveFoldersSubmenu = Object.fromEntries(
    saveFolders.map((folder, i) => [
      `/${folder}`,
      [
        folder === saveFolder ? [true] : [],
        changeSaveFolder.bind(null, folder),
      ],
    ]),
  );

  const saveMehodSubmenu = Object.fromEntries(
    Object.entries(EVENT_MEANINGS).map(([method, title]) => [
      title,
      [method === saveMethod ? [true] : [], changeSaveMethod.bind(null, method)],
    ]),
  );

  const saveNamingSubmenu = Object.fromEntries(
    NAMING_STATES.map((naming) => [
      naming,
      [
        naming === saveNaming ? [true] : [],
        changeSaveNaming.bind(null, naming),
      ],
    ]),
  );

  const downloadAllSubmenu = Object.fromEntries(
    DOWNLOAD_ALL_OPTIONS.map((title, i) => [title, downloadAll.bind(null, i)]),
  );

  await createContextMenu({
    [TITLE.MAIN(active, tryOriginal)]: {
      [TITLE.SWITCH(active)]: onSwitchClicked,
      [TITLE.TRY_DOWNLOAD_ORIGINAL(tryOriginal)]: tryOriginalSubmenu,
      [separator(0)]: null,
      [TITLE.FOLDER_SUBMENU(saveFolder)]: saveFoldersSubmenu,
      [TITLE.METHOD_SUBMENU(saveMethod)]: saveMehodSubmenu,
      [TITLE.NAMING_SUBMENU(saveNaming)]: saveNamingSubmenu,
      [separator(1)]: null,
      [TITLE.DOWNLOAD_ALL_SUBMENU]: downloadAllSubmenu,
      [TITLE.SHOW_PICTURES_GALERY]: openPagePictures,
      [separator(2)]: null,
      [TITLE.SETTINGS]: openSettings,
    },
  });
}

async function onSwitchClicked() {
  console.log("clicked!")
  const active = await runUserScript(!State.active(), State.saveMethod());
  State.active(active);
  setupContextMenu(State.getContextMenuState());
}

function changeTryDownloadOriginal(tryOriginal) {
  browser.storage.local.set({ tryOriginal });
}

function changeSaveFolder(saveFolder) {
  browser.storage.local.set({ saveFolder });
}

function changeSaveMethod(saveMethod) {
  browser.storage.local.set({ saveMethod });
  runUserScript(State.active(), saveMethod);
}

function changeSaveNaming(saveNaming) {
  browser.storage.local.set({ saveNaming });
}

async function openPagePictures() {
  prepareForGalleryPage(COLLECTING_REASON.FOR_GALLERY);
}

function downloadAll(downloadIdx) {
  downloadIdx == 1
    ? prepareForGalleryPage(COLLECTING_REASON.DOWNLOAD_ON_SITE_AS_ARCHIVE)
    : prepareForGalleryPage(COLLECTING_REASON.DOWNLOAD_ON_SITE_RAW);
}
