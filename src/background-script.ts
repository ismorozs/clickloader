const browser = require("webextension-polyfill");

import State from "@common/state";
import { openDownloadAllPopup, runUserScript } from "@background/actions";
import { setupContextMenu } from "@background/context-menu";
import "@background/message-answers";
import { getCurrentTab } from "@background/helpers";
import { normalizeFolderName } from "@common/helpers";

browser.tabs.onRemoved.addListener(onTabRemoved);
browser.tabs.onActivated.addListener(onTabActivated);
browser.tabs.onUpdated.addListener(onTabUpdated);

browser.browserAction.onClicked.addListener(openDownloadAllPopup);

normalizeFolders();
setupContextMenu();

async function onTabActivated() {
  const tab = await getCurrentTab();
  await setupContextMenu(tab);
  await runUserScript(tab);
}

async function onTabUpdated(
  tabId: number,
  changeInfo: Record<string, string>,
  tab: ITab,
) {
  if (tab.active && tab.status === "complete") {
    await onTabRemoved(tab.id);
    await runUserScript(tab);
  }
}

async function onTabRemoved(tabId: number) {
  const { tabs } = State.get();
  delete tabs[tabId];
  await State.set({ tabs });
}

State.onChange(["active", "saveMethod"], async () => await runUserScript());

State.onChange(
  [
    "active",
    "saveMethod",
    "saveFolder",
    "fileNaming",
    "saveFolders",
    "tryOriginal",
  ],
  async () => await setupContextMenu(),
);

function normalizeFolders() {
  const { saveFolders } = State.get();
  State.set({
    saveFolders: saveFolders.map((f: string) => normalizeFolderName(f)),
  });
}
