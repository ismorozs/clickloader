import Messages, { MessagePopup } from '@common/messages';
import State from "@common/state";
import { saveContent } from './actions';

Messages.saveContent(saveContent);
Messages.updateState(async (state: IMessageNewState) => {
  if (state["specialRules"]) {
    await State.set({ specialRules: [] });
  }

  State.set(state);
});

MessagePopup.stopDownloading(() => State.set({ isDownloadingInProgress: false }));
