import Messages from "@common/messages";
import { MessagePopup } from "@common/messages/popup";
import State, { isDownloadingInProgress } from "@common/state";
import {
  downloadAllOriginalImages,
  openSettings,
  saveContent,
  showDownload,
  openDownload,
  openGalleryPage
} from "./actions";
import { normalizeDownloadOptions } from "@common/helpers";

Messages.saveContent(saveContent);
Messages.updateState(async (state: IMessageNewState) => {
  if (state["specialRules"]) {
    await State.set({ specialRules: [] });
  }

  State.set(state);
});

MessagePopup.stopDownloading(({ id }: IMessageStopDownloading) =>
  isDownloadingInProgress(id, false),
);
MessagePopup.showDownload(showDownload);
MessagePopup.openDownload(openDownload);
MessagePopup.openSettings(openSettings);
MessagePopup.openGalleryPage((message: IDownloadOptions) => {
  openGalleryPage({ ...message, ...normalizeDownloadOptions(message) });
});
MessagePopup.downloadAllOriginalImages((message: IMessageDownloadAllImages) => {
  message.options = { ...message.options, ...normalizeDownloadOptions(message.options!) }
  downloadAllOriginalImages(message);
});
