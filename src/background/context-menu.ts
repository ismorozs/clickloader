const browser = require("webextension-polyfill");
import createContextMenu from "webextension-contextmenu";

import State from "@common/state";
import { openSettings, openGalleryPage } from "./actions";
import { getCurrentTab } from "./helpers";

const EVENT_MEANINGS = {
  contextmenu: "Right-click",
  mousedown: "Shift + Left-click",
  dblclick: "Double-click",
};

const TRY_ORIGINAL_STATES = ["Disabled", "Download original"];
const NAMING_STATES = ["Title", "URL", "Original"];
const DOWNLOAD_ALL_OPTIONS = ["Raw", "As archive"];

const TITLE = {
  MAIN: (isActive: boolean, isTryOriginal: boolean) =>
    `Save on Click ${isActive ? "(active)" : ""} ${isTryOriginal ? "(+)" : ""}`,
  SWITCH: (isActive: boolean) => (isActive ? "Disable" : "Enable"),
  FOLDER_SUBMENU: (currentFolder: string) => "Save folder: /" + currentFolder,
  METHOD_SUBMENU: (currentMethod: string) =>
    "Save method: " + EVENT_MEANINGS[currentMethod as keyof typeof EVENT_MEANINGS],
  NAMING_SUBMENU: (currentNaming: string) => `Save naming: ${currentNaming}`,
  DOWNLOAD_ALL_SUBMENU: "Download all from the page",
  TRY_DOWNLOAD_ORIGINAL: (isTryOriginal: boolean) =>
    `Try download original ${isTryOriginal ? "(+)" : ""}`,
  SHOW_PICTURES_GALERY: "Show page pictures",
  SETTINGS: "Settings",
};

function separator(str: number) {
  return `${Date.now()}${str}`;
}

export async function setupContextMenu(tab?: ITab) {
  const {
    active,
    saveFolders,
    saveFolder,
    saveMethod,
    saveNaming,
    tryOriginal,
  } = State.get();
  const { url } = tab || await getCurrentTab();
  const [,,,specialNaming,specialFolder] = State.getSpecialRule(url);
  
  const currentSaveNaming = specialNaming || saveNaming;
  const currentSaveFolder = `${saveFolder}${specialFolder ? specialFolder : ""}`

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
    saveFolders.map((folder: string) => [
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

  const saveNamingSubmenu = specialNaming ? openSettings : Object.fromEntries(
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
      [TITLE.SWITCH(active)]: onSwitchClicked.bind(null, !active),
      [TITLE.TRY_DOWNLOAD_ORIGINAL(tryOriginal)]: tryOriginalSubmenu,
      [separator(0)]: null,
      [TITLE.FOLDER_SUBMENU(currentSaveFolder)]: saveFoldersSubmenu,
      [TITLE.NAMING_SUBMENU(currentSaveNaming)]: saveNamingSubmenu,
      [TITLE.METHOD_SUBMENU(saveMethod)]: saveMehodSubmenu,
      [separator(1)]: null,
      [TITLE.DOWNLOAD_ALL_SUBMENU]: downloadAllSubmenu,
      [TITLE.SHOW_PICTURES_GALERY]: openPagePictures,
      [separator(2)]: null,
      [TITLE.SETTINGS]: openSettings,
    },
  });
}

async function onSwitchClicked(active: boolean) {
  State.set({ active });
}

function changeTryDownloadOriginal(tryOriginal: boolean) {
  State.set({ tryOriginal });
}

function changeSaveFolder(saveFolder: string) {
  State.set({ saveFolder });
}

function changeSaveMethod(saveMethod: string) {
  State.set({ saveMethod });
}

function changeSaveNaming(saveNaming: string) {
  State.set({ saveNaming });
}

function openPagePictures() {
  openGalleryPage();
}

function downloadAll(downloadIdx: number) {
  // downloadIdx == 1
  //   ? prepareForGalleryPage(COLLECTING_REASON.DOWNLOAD_ON_SITE_AS_ARCHIVE)
  //   : prepareForGalleryPage(COLLECTING_REASON.DOWNLOAD_ON_SITE_RAW);
}
