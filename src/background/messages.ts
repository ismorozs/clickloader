import { MessagePopup } from "@common/messages/popup";
import { executeScript, getCurrentTab } from "./helpers";
import { SCRIPTS } from "@common/consts";
import { isScriptUsed } from "@common/state";

export async function updatePopupLog(
  {
    text,
    subtext,
    downloadId,
  }: {
    text: string[];
    subtext?: string[];
    downloadId?: number;
  },
  downloadTab?: ITab,
) {
  await updatePopup(
    {
      log: [{ text, subtext, downloadId }],
    },
    downloadTab,
  );
}

export async function updatePopupLoading(
  currentFile: string,
  currentCount: number,
  total: number,
  downloadTab: ITab,
) {
  await updatePopup(
    {
      currentFile,
      currentCount,
      total,
      isDownloading: true,
    },
    downloadTab,
  );
}

export async function updatePopup(
  newState: IMessageUpdatePopup,
  popupTab?: ITab,
) {
  const { id } = popupTab || (await getCurrentTab());

  if (!isScriptUsed(id, SCRIPTS.SHOW_POPUP)) {
    await executeScript(id, SCRIPTS.SHOW_POPUP);
    isScriptUsed(id, SCRIPTS.SHOW_POPUP, true);
  }
  
  return MessagePopup.update({ ...newState, id, open: true }, id);
}
