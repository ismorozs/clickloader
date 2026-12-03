import createMessages from "webextension-messages";

export default createMessages([
  "switchClickHandler",
  "getOriginalImageUrl",
  "saveContent",
  "updateState",
  "setupGallery",
]);

export const MessageGatherAllThumbnails = createMessages("MessageGatherAllThumbnails");

export const MessagePopup = createMessages([
  "build",
  "updateProgress",
  "stopDownloading"
], "MessagePopup");