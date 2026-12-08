import createMessages from "webextension-messages";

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
