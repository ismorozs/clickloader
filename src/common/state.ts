import Varstor from "varstor/webextension";
import { EXTENSION_NAME } from "./consts";

await Varstor.add({
  active: false,
  tabs: {},
  galleryData: {},
});

await Varstor.addPersistent({
  saveFolder: EXTENSION_NAME + "/",
  saveMethod: "contextmenu",
  fileNaming: "Title",
  saveFolders: ["", EXTENSION_NAME + "/"],
  tryOriginal: false,
  pageRules: [["", "", "", "", ""]],
});

export function getPageRules(url: string): IPageRules {
  const { pageRules, fileNaming } = Varstor.get();
  let pagesRules;
  for (const params of pageRules) {
    console.log(url, params);
    if (url.startsWith(params[0])) {
      pagesRules = {
        url: params[0],
        thumbnailSelector: params[1],
        originalSelector: params[2],
        fileNaming: params[3] || fileNaming,
        saveFolder: params[4],
        isFocusOnTabRequired: params[5],
      };
      break;
    }
  }

  return pagesRules?.url?.length ? pagesRules : {} as IPageRules;
}

export function isDownloadingInProgress(id: number, boolean?: boolean) {
  return tabState(id, "isDownloadingInProgress", boolean);
}

export function tabState(id: number, prop: string, boolean?: unknown) {
  const { tabs } = Varstor.get();
  if (!tabs[id]) {
    tabs[id] = {};
  }

  if (typeof boolean !== "undefined") {
    tabs[id][prop] = boolean;
    Varstor.set({ tabs });
  }

  return tabs[id][prop];
}

export const isScriptUsed = tabState;

export default {
  ...Varstor,
  isDownloadingInProgress,
  getPageRules,
  isScriptUsed: tabState,
  rootFolder: () => EXTENSION_NAME + "/",
};
