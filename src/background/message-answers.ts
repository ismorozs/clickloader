import Messages, { MessagePopup } from '@common/messages';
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