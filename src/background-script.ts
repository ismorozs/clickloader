const browser = require("webextension-polyfill");

import State from "@common/state";
import { runUserScript } from "@background/actions";
import { setupContextMenu } from "@background/context-menu";
import "@background/message-answers";

browser.tabs.onRemoved.addListener(onTabRemoved);
browser.tabs.onActivated.addListener(runUserScript);
browser.tabs.onUpdated.addListener(onTabUpdated);

setupContextMenu();

async function onTabUpdated(tabId: number, changeInfo: Record<string, string>, tab: ITab) {
  if (tab.active && tab.status === "complete") {
    await onTabRemoved(tab.id);
    runUserScript();
  }
}

async function onTabRemoved(tabId: number) {
  const { tabs } = State.get();
  delete tabs[tabId];
  await State.set({ tabs });
}

State.onChange(["active", "saveMethod"], runUserScript);

State.onChange(
  [
    "active",
    "saveMethod",
    "saveFolder",
    "saveNaming",
    "saveFolders",
    "tryOriginal",
  ],
  setupContextMenu,
);
