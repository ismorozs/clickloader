import Messages from '@common/messages';
import { MessagePopup } from "@common/messages/popup";
import State, { isDownloadingInProgress } from "@common/state";
import { openSettings, saveContent, showDownload } from './actions';

Messages.saveContent(saveContent);
Messages.updateState(async (state: IMessageNewState) => {
  if (state["specialRules"]) {
    await State.set({ specialRules: [] });
  }

  State.set(state);
});

MessagePopup.stopDownloading(({ id }: IMessageStopDownloading) => isDownloadingInProgress(id, false));
MessagePopup.showDownload(showDownload);
MessagePopup.openSettings(openSettings);