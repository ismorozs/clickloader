declare module "simple-els/min";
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
  url: string;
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

type IMessagePopupBuild = {
  totalCount: number;
}

type IMessagePopupUpdateProgress = {
  count: number;
  href: string;
}

type IMessageNewState = {
  saveFolders: string[],
  specialRules: string[][];
}

type IMessageDownloadAllImagesRaw = {
  imagesData: IMessageSaveContent[];
  downloadTab: ITab;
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