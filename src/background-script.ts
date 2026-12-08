const browser = require("webextension-polyfill");

import State, { getPageRules } from "@common/state";
import { runUserScript } from "@background/actions";
import { setupContextMenu } from "@background/context-menu";
import "@background/message-answers";
import { getCurrentTab } from "@background/helpers";

browser.tabs.onRemoved.addListener(onTabRemoved);
browser.tabs.onActivated.addListener(onTabActivated);
browser.tabs.onUpdated.addListener(onTabUpdated);

setupContextMenu();

async function onTabActivated() {
  const tab = await getCurrentTab();
  const pageRule = getPageRules(tab.url);
  if (pageRule.fileNaming || pageRule.saveFolder) {
    await setupContextMenu(tab);
  }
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
