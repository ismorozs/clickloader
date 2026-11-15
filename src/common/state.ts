import Varstor from 'varstor/webextension';


const EXTENSION_NAME = 'Save on Click';

await Varstor.add({
  active: false,
  tabs: {},
  isDownloadingInProgress: false,
  galleryImagesTab: null,
  galleryData: null,
  thumbsCount: 0,
  isNoThumbCase: false,
  savedOriginalUrls: [],
});

await Varstor.addPersistent({
  saveFolder: EXTENSION_NAME + "/",
  saveMethod: "contextmenu",
  saveNaming: "Title",
  saveFolders: ["", EXTENSION_NAME + "/"],
  tryOriginal: false,
  specialRules: [["", "", "", "", ""]],
});

export default {
  ...Varstor,
  rootFolder: () => EXTENSION_NAME + "/",
};
