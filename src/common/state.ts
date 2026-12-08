import Varstor from "varstor/webextension";
import { EXTENSION_NAME } from "./consts";

await Varstor.add({
  active: false,
  tabs: {},
});

await Varstor.addPersistent({
  saveFolder: EXTENSION_NAME + "/",
  saveMethod: "contextmenu",
  fileNaming: "Title",
  saveFolders: ["", EXTENSION_NAME + "/"],
  tryOriginal: false,
  specialRules: [["", "", "", "", ""]],
});

export function getPageRules(url: string): ISpecialRule {
  const { specialRules, fileNaming } = Varstor.get();
  for (const params of specialRules) {
    if (url.startsWith(params[0])) {
      return {
        url: params[0],
        thumbnailSelector: params[1],
        originalSelector: params[2],
        fileNaming: params[3] || fileNaming,
        saveFolder: params[4],
        isFocusOnTabRequired: params[5],
      };
    }
  }

  return {} as ISpecialRule;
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
