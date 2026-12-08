import { MessagePopup } from "@common/messages/popup";
import { executeScript, getCurrentTab } from "./helpers";
import { SCRIPTS } from "@common/consts";
import { isScriptUsed } from "@common/state";
import { formatTime } from "@common/helpers";

// export async function updatePopupLog(downloadId: number, downloadUrl: IDownloadData, downloadTab: ITab) {
//   await updatePopup(
//     {
//       log: [[{ text: dow }]],
//     },
//     downloadTab,
//   );
// }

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
  text[0] = `${formatTime(Date.now())} - ${text[0]}`;
  await updatePopup(
    {
      log: [{ text, subtext, downloadId, timestamp: Date.now() }],
    },
    downloadTab,
  );
}

export async function updatePopup(
  newState: IMessageUpdatePopup,
  popupTab?: ITab,
) {
  const tab = popupTab || (await getCurrentTab());

  if (!isScriptUsed(tab.id, SCRIPTS.PAGE)) {
    await executeScript(tab, SCRIPTS.PAGE);
    isScriptUsed(tab.id, SCRIPTS.PAGE, true);
  }

  return MessagePopup.update({ ...newState, open: true }, tab.id);
}
