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
  if (state.pageRules) {
    await State.set({ pageRules: [] });
  }

  if (state.saveFolders) {
    await State.set({ saveFolders: [] });
  }

  State.set(state);
});
Messages.getGalleryData(() => State.get().galleryData);

MessagePopup.stopDownloading(({ id }: IMessageStopDownloading) =>
  isDownloadingInProgress(id, false),
);
MessagePopup.showDownload(showDownload);
MessagePopup.openDownload(openDownload);
MessagePopup.openSettings(openSettings);
MessagePopup.openGalleryPage(openGalleryPage);
MessagePopup.downloadAllOriginalImages((message: IDownloadOptions) => {
  downloadAllOriginalImages(normalizeDownloadOptions(message));
});
