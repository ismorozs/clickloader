const browser = require("webextension-polyfill");
import createContextMenu from "webextension-contextmenu";

import State, { getPageSettings } from "@common/state";
import { openSettings, openGalleryPage, openDownloadAllPopup } from "./actions";
import { getCurrentTab } from "./helpers";
import { normalizeFolderName } from "@common/helpers";
import { OPEN_IMAGES_IN_SEPARATE_TAB } from "@common/consts";

const EVENT_MEANINGS = {
  contextmenu: "Right-click",
  mousedown: "Shift + Left-click",
  dblclick: "Double-click",
};

const TRY_ORIGINAL_STATES = ["Disabled", "Download original"];
const NAMING_STATES = ["Title", "URL", "Original"];
const DOWNLOAD_ALL_OPTIONS = ["As archive", "Raw"];

const TITLE = {
  MAIN: (isActive: boolean) => `Save on Click ${isActive ? "(active)" : ""}`,
  SWITCH: (isActive: boolean) => (isActive ? "Disable" : "Enable"),
  FOLDER_SUBMENU: (currentFolder: string) => "Save folder: /" + currentFolder,
  METHOD_SUBMENU: (currentMethod: string) =>
    "Save method: " +
    EVENT_MEANINGS[currentMethod as keyof typeof EVENT_MEANINGS],
  NAMING_SUBMENU: (currentNaming: string) => `Save naming: ${currentNaming}`,
  DOWNLOAD_ALL_SUBMENU: "Download all from the page",
  TRY_DOWNLOAD_ORIGINAL: (isTryOriginal: boolean) =>
    `Try download original ${isTryOriginal ? "(+)" : ""}`,
  SHOW_PICTURES_GALERY: OPEN_IMAGES_IN_SEPARATE_TAB,
  SETTINGS: "Settings",
};

function separator(str: number) {
  return `${Date.now()}${str}`;
}

export async function setupContextMenu(currentTab?: ITab) {
  const { active, saveFolders, saveFolder, saveMethod, fileNaming } =
    State.get();
  const tab = currentTab || (await getCurrentTab());
  const pageRules = getPageSettings(tab.url);

  const currentSaveNaming = pageRules.fileNaming || fileNaming;
  const currentSaveFolder = normalizeFolderName(
    `${saveFolder}/${pageRules.saveFolder ? pageRules.saveFolder : ""}`,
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
      [
        method === saveMethod ? [true] : [],
        changeSaveMethod.bind(null, method),
      ],
    ]),
  );

  const saveNamingSubmenu = pageRules.fileNaming
    ? openSettings
    : Object.fromEntries(
        NAMING_STATES.map((naming) => [
          naming,
          [
            naming === fileNaming ? [true] : [],
            changeSaveNaming.bind(null, naming),
          ],
        ]),
      );

  await createContextMenu({
    [TITLE.MAIN(active)]: {
      [TITLE.SWITCH(active)]: onSwitchClicked.bind(null, !active),
      [separator(0)]: null,
      [TITLE.FOLDER_SUBMENU(currentSaveFolder)]: saveFoldersSubmenu,
      [TITLE.NAMING_SUBMENU(currentSaveNaming)]: saveNamingSubmenu,
      [TITLE.METHOD_SUBMENU(saveMethod)]: saveMehodSubmenu,
      [separator(1)]: null,
      [TITLE.DOWNLOAD_ALL_SUBMENU]: openDownloadAllPopup,
      [TITLE.SHOW_PICTURES_GALERY]: openGalleryPage,
      [separator(2)]: null,
      [TITLE.SETTINGS]: openSettings,
    },
  });
}

async function onSwitchClicked(active: boolean) {
  State.set({ active });
}

function changeSaveFolder(saveFolder: string) {
  State.set({ saveFolder });
}

function changeSaveMethod(saveMethod: string) {
  State.set({ saveMethod });
}

function changeSaveNaming(fileNaming: string) {
  State.set({ fileNaming });
}
