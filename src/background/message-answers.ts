import Messages from "@common/messages";
import { MessagePopup } from "@common/messages/popup";
import State, { isDownloadingInProgress } from "@common/state";
import {
  downloadAllOriginalImages,
  openSettings,
  saveContent,
  showDownload,
  openDownload,
  openGalleryPage,
} from "./actions";
import { normalizeDownloadOptions } from "@common/helpers";

Messages.saveContent(saveContent);
Messages.updateState(async (state: IMessageNewState) => {
  if (state["specialRules"]) {
    await State.set({ specialRules: [] });
  }

  State.set(state);
});
Messages.setupGallery(() => State.get().galleryData);

MessagePopup.stopDownloading(({ id }: IMessageStopDownloading) =>
  isDownloadingInProgress(id, false),
);
MessagePopup.showDownload(showDownload);
MessagePopup.openDownload(openDownload);
MessagePopup.openSettings(openSettings);
MessagePopup.openGalleryPage((message: IDownloadOptions) => {
  openGalleryPage(normalizeDownloadOptions(message));
});
MessagePopup.downloadAllOriginalImages((message: IDownloadOptions) => {
  downloadAllOriginalImages(normalizeDownloadOptions(message));
});
