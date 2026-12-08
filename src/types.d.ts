declare module "simple-els/min";
declare module "varstor";
declare module "varstor/min";
declare module "varstor/webextension";
declare module "webextension-messages/min";
declare module "webextension-contextmenu";

interface Window {
  hasRun: boolean;
  thumbnailsScriptRun: boolean;
  popupScriptRun: boolean;
  saveMethod: string;
}

interface HTMLElement {
  [string: string]: (
    eventName: string,
    eventHandler: (e: Event) => void,
  ) => void;
}

interface ITab {
  id: number;
  url: string;
  pendingUrl: string;
  active: boolean;
  status: string;
}

type IMessageSwitchClickHandler = {
  active: boolean;
  saveMethod: string;
};

type IMessageSaveContent = IImageFullData;

type IMessageGatherAllThumbnails = {
  thumbnailSelector?: string;
};

type IMessagePopupBuild = {
  totalCount: number;
};

type IMessagePopupUpdateProgress = {
  count: number;
  href: string;
};

type IMessageNewState = {
  saveFolders: string[];
  pageRules: string[][];
};

type IMessageDownloadAllImages = {
  imagesData: IMessageSaveContent[];
  downloadTab: ITab;
  asArchive?: boolean;
  options: IDownloadOptions;
};

type IMessageShowDownload = {
  downloadId: number;
};

type IPopupLogItem = {
  downloadId?: number;
  text?: string[];
  subtext?: string[];
  timestamp?: number;
};

type IPopupState = {
  open?: boolean;
  log?: IPopupLogItem[];
  currentFile?: string;
  currentCount?: number;
  total?: number;
  id?: number;
  isPreparingDownload?: boolean;
  isPreparingGallery?: boolean;
  asArchive?: boolean;
  typesExclude?: string;
  pageRules?: any;
};

type IMessageUpdatePopup = IPopupState;

type IMessageStopDownloading = {
  id: number;
};

type IMessageOpenSettings = {
  url: string;
};

type IMessageSetupGallery = {
  id: number;
};

type IImageData = {
  title: string;
  href: string;
  url: string;
  selector: string;
};

type IImageFullData = {
  thumbnail: IImageData;
  original: IImageData;
  orderedNumber: number;
  downloadUrl: string;
  name?: string;
  filename?: string;
  folderPath?: string;
};

type IPageRules = {
  url: string;
  thumbnailSelector: string;
  originalSelector: string;
  fileNaming: string;
  saveFolder: string;
  isFocusOnTabRequired: boolean;
};

type IDownloadData = {
  downloadUrl: string;
  thumbnailUrl: string;
  fileName: string;
  thumbnailFileName: string;
  folderPath: string;
};

type IDownloadOptionsRaw = {
  startingNumber: string;
  positionFrom: string;
  positionTo: string;
  typesExclude: string;
  typesInclude: string;
  sizeMin: string;
  sizeMax: string;
};

type IDownloadOptions = {
  prefix?: boolean;
  suffix?: boolean;
  startingNumber?: number;
  positionFrom?: number;
  positionTo?: number;
  typesExclude?: any;
  typesInclude?: any;
  urlsExclude?: any;
  urlsInclude?: any;
  thumbnailUrlsExclude?: any;
  thumbnailUrlsInclude?: any;
  originalHrefExclude?: any;
  originalHrefInclude?: any;
  sizeMin?: number;
  sizeMax?: number;
  prefix?: string;
  asArchive?: boolean;
  originalSelector?: string;
  thumbnailSelector?: string;
  fileNaming?: string;
  saveFolder?: string;
  filenameLength?: number;
  imagesData?: IImageFullData;
  options?: IDownloadOptions;
};
