import { MessagePopup } from "@common/messages/popup";
import { executeScript, getCurrentTab } from "./helpers";
import { SCRIPTS } from "@common/consts";
import { isScriptUsed } from "@common/state";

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
  await updatePopup(
    {
      log: [{ text, subtext, downloadId }],
    },
    downloadTab,
  );
}

export async function updatePopup(
  newState: IMessageUpdatePopup,
  popupTab?: ITab,
) {
  const { id } = popupTab || (await getCurrentTab());

  if (!isScriptUsed(id, SCRIPTS.PAGE)) {
    await executeScript(id, SCRIPTS.PAGE);
    isScriptUsed(id, SCRIPTS.PAGE, true);
  }

  return MessagePopup.update({ ...newState, id, open: true }, id);
}
