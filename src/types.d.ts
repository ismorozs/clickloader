declare module "simple-els/min";
declare module "varstor";
declare module "varstor/min";
declare module "varstor/webextension";
declare module "webextension-messages/min";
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

type IMessageSaveContent = IImageFullData;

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

type IMessageShowDownload = {
  downloadId: number;
}

type IPopupLogItem = {
  downloadId?: number;
  text?: string[];
  subtext?: string[];
}

type IPopupState = {
  open?: boolean;
  log?: IPopupLogItem[];
  currentFile?: string;
  currentCount?: number;
  total?: number;
  id?: number;
  isDownloading?: boolean;
}

type IMessageUpdatePopup = IPopupState;

type IMessageStopDownloading = {
  id: number;
}

type IMessageOpenSettings = {
  url: string;
}

type IImageData = {
  title: string;
  href: string;
  url: string;
  selector: string;
}

type IImageFullData = {
  thumbnail: IImageData,
  original: IImageData,
}

type ISpecialRule = {
  url: string;
  thumbnailSelector: string;
  originalSelector: string;
  naming: string;
  folder: string;
  isFocusOnTabRequired: boolean;
}