import Messages from "@common/messages";

Messages.getOriginalImageUrl((imageSelector: string) => {
  const img = document.querySelector(imageSelector);
  return img && (img as HTMLImageElement).src;
});
