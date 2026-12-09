import State from "@common/state";
import Messages from "@common/messages";
import "../page-script";
import {
  normalizeFolderName,
  removeForbiddenCharacters,
} from "@common/helpers";
import {
  createElement,
  createSelect,
  emptyNode,
  hasClass,
  setupEventHandler,
  downloadFile,
} from "@common/markup";
import { DELIMITER } from "@common/consts";

const NEW_FOLDER_INPUT = document.querySelector(".newFolder");
const FOLDERS_LIST = document.querySelector(".saveFoldersList");
const SPECIAL_RULES_LIST = document.querySelector(".specialRulesList");
const UPLOAD_RULES_INPUT = document.querySelector(".uploadRulesInput");

const RULES_KEYS = ["url", "thumbImg", "image", "naming", "folder"];
const NAMING_OPTIONS = ["Title", "URL", "Original"];

setupEventHandler(FOLDERS_LIST, "click", handleFolder);
setupEventHandler(SPECIAL_RULES_LIST, "click", handleSpecialRules);
setupEventHandler(".addNew", "click", saveNewFolder);
setupEventHandler(".saveRulesButton", "click", saveSpecialRules);
setupEventHandler(".downloadRules", "click", downloadSpecialRules);
setupEventHandler(".uploadRulesButton", "click", () =>
  UPLOAD_RULES_INPUT.click(),
);
setupEventHandler(UPLOAD_RULES_INPUT, "change", uploadSpecialRules);

setupOptions();

async function setupOptions() {
  await setupFoldersList();
  await setupSpecialRules();
}

async function setupSpecialRules() {
  const { pageRules } = State.get();
  emptyNode(SPECIAL_RULES_LIST);

  pageRules.forEach((params, rowIdx) => {
    const row = createElement("tr", "");

    params.forEach((value, i) => {
      const name = RULES_KEYS[i];
      let input;

      switch (name) {
        case "naming":
          input = createSelect(value, NAMING_OPTIONS, [name]);
          break;
        default:
          input = createElement("input", value, [name]);
          break;
      }

      const cell = document.createElement("td");
      cell.appendChild(input);

      row.appendChild(cell);
    });

    if (rowIdx !== pageRules.length - 1) {
      const removeButton = createElement("button", "Remove", [
        "remove",
        "attentionButton",
      ]);
      removeButton.dataset.index = rowIdx;
      row.appendChild(removeButton);
    }

    SPECIAL_RULES_LIST.appendChild(row);
  });
}

async function setupFoldersList() {
  const { saveFolders } = State.get();
  emptyNode(FOLDERS_LIST);

  saveFolders.forEach((folder, i) => {
    if (!i) {
      return;
    }

    const item = document.createElement("li");
    const folderPath = createElement("span", "/" + folder, ["folderPath"]);
    const editButton = createElement("button", "Edit", ["edit"]);
    editButton.dataset.folder = folder;
    const removeButton = createElement("button", "Forget", [
      "remove",
      "attentionButton",
    ]);
    removeButton.dataset.folder = folder;
    item.appendChild(folderPath);
    item.appendChild(editButton);
    item.appendChild(removeButton);

    FOLDERS_LIST.appendChild(item);
  });
}

function saveNewFolder() {
  const newFolder = normalizeFolderName(
    removeForbiddenCharacters(NEW_FOLDER_INPUT.value),
  );

  const { saveFolders } = State.get();

  if (!saveFolders.includes(newFolder)) {
    saveFolders.push(newFolder);
    saveFolders.sort();
  }

  State.set({ saveFolders });

  NEW_FOLDER_INPUT.value = "";
}

function handleFolder(e) {
  const el = e.target;

  if (el.classList.contains("edit")) {
    editFolder(el.dataset.folder);
    return;
  }

  if (el.classList.contains("remove")) {
    removeFolder(el.dataset.folder);
  }
}

function handleSpecialRules(e) {
  const el = e.target;

  if (el.classList.contains("remove")) {
    removeRule(el.dataset.index);
  }
}

function removeRule(index) {
  const { pageRules } = State.get();

  pageRules.splice(index, 1);

  State.set({ pageRules });
}

function editFolder(folder) {
  NEW_FOLDER_INPUT.value = folder;
  setTimeout(() => NEW_FOLDER_INPUT.focus());
}

function removeFolder(folder) {
  const { saveFolders, saveFolder } = State.get();

  saveFolders.splice(saveFolders.indexOf(folder), 1);

  State.set({
    saveFolders,
    saveFolder: folder === saveFolder ? State.rootFolder() : saveFolder,
  });
}

function saveSpecialRules() {
  const newSpecialRules = [];

  Array.from(SPECIAL_RULES_LIST.children).forEach((rulesRow) => {
    const newRules = [];

    Array.from(rulesRow.children).forEach((ruleCell) => {
      const input = ruleCell.querySelector("[value]");

      if (!input) {
        return;
      }

      if (hasClass(input, "folder")) {
        newRules.push(
          normalizeFolderName(removeForbiddenCharacters(input.value)),
        );
        return;
      }

      newRules.push(input.value);
    });

    newSpecialRules.push(newRules);
  });

  if (newSpecialRules[newSpecialRules.length - 1][0]) {
    newSpecialRules.push(["", "", "", "", ""]);
  }

  State.set({ pageRules: newSpecialRules });

  return newSpecialRules;
}

function downloadSpecialRules() {
  const newSpecialRules = saveSpecialRules();

  const text = newSpecialRules.reduce(
    (a, str) => a + str.join(DELIMITER.H) + DELIMITER.V,
    "",
  );

  downloadFile(text, "text/plain", "Save on Click Rules.txt");
}

function uploadSpecialRules(e) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const pageRules = reader.result
      .split(DELIMITER.V)
      .map((str) => str.split(DELIMITER.H));
    pageRules.pop();
    State.set({ pageRules });
  });

  if (e.target.files.length) {
    const text = e.target.files[0];
    reader.readAsText(text);
  }
}

State.onChange(["saveFolders", "pageRules"], () => {
  const { saveFolders, pageRules } = State.get();
  Messages.updateState({ saveFolders, pageRules });

  setupFoldersList();
  setupSpecialRules();
});
