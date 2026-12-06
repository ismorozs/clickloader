import createMessages from "webextension-messages/min";

export const MessagePopup = createMessages(
  [
    "update",
    "showDownload",
    "stopDownloading",
    "openSettings",
    "openDownload",
    "openGalleryPage",
    "downloadAllOriginalImages",
  ],
  "MessagePopup",
);
