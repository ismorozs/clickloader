import createMessages from "webextension-messages/min";

export default createMessages([
  "switchClickHandler",
  "getOriginalImageUrl",
  "saveContent",
  "updateState",
  "setupGallery",
]);

export const MessageGatherAllThumbnails = createMessages("MessageGatherAllThumbnails");

export const MessagePopup = createMessages([
  "update",
  "showDownload",
  "stopDownloading",
  "openSettings",
], "MessagePopup");