declare module "webextension-messages";
declare module "varstor/webextension";
declare module "webextension-contextmenu";

interface Window {
  hasRun: boolean;
  saveMethod: string;
}

interface HTMLElement {
  [string: string]: (eventName: string, eventHandler: (e: Event) => void) => void
}

interface ITab {
  id: number;
  active: boolean;
  status: string;
}

type IMessageSwitchClickHandler = {
  active: boolean;
  saveMethod: string;
}

type IMessageSaveContent = IImageFullData & {
  forceOriginal?: boolean;
};

type IMessageGatherAllThumbnails = {
  thumbnailSelector?: string;
}

type IMessageNewState = {
  saveFolders: string[],
  specialRules: string[][];
}

type IImageData = {
  title: string;
  href: string;
  url: string;
  imageSelector: string;
}

type IImageFullData = {
  thumbnail: IImageData,
  original: IImageData,
}