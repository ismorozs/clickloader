import Varstor from "varstor";
import create from "simple-els";
import { MessagePopup } from "@common/messages/popup";
import {
  DEFAULT_DOWNLOAD_SETTINGS,
  EXTENSION_NAME,
  OPEN_IMAGES_IN_SEPARATE_TAB,
} from "@common/consts";
import LogItem from "../LogItem/LogItem";
import { input, select } from "@page/helpers";
import styles from "./styles.css";

function closePopup() {
  Varstor.set({ open: false, total: 0, log: [] });
}

function closeSettings() {
  Varstor.set({ isPreparingDownload: false });
}

export default create(
  (_) =>
    `<div @container>
    <div .topbar>
      <p .header .download-header>
        Download All
        <select @as-archive>
          <option value="true">As Archive</option>
          <option value="">Raw</option>
        </select>
      </p>
      <p .header .default-header>${EXTENSION_NAME}</p>
      <p .header .header-right @show >${OPEN_IMAGES_IN_SEPARATE_TAB}</p>
      <div @close title="Close"></div>
    </div>
    <ul @log>
      ${_(LogItem, (log) => log)}
    </ul>
    <div @options>
      <div>
        <div .option .starting-number title='if naming options is not "Original"'>
          <p>Add numeric <select @prefix ><option value="false">suffixes</option><option value="true">prefixes</option></select> starting from:</p>
          ${input("starting-number", { placeholder: 1, type: "number" })}
        </div>
        <div .option .fileposition>
          ${input("position-from", { placeholder: "first", type: "number", label: "Download found files from:" })}
          ${input("position-to", { placeholder: "last", type: "number", label: "to: " })}
        </div>
        <div .option .filetypes title="comma or space separated file extensions, like: svg, gif...">
          ${input("types-exclude", { placeholder: "comma separated", label: "File types ignore:" })}
          ${input("types-include", { placeholder: "file extensions", label: "include:" })}
        </div>
        <div .option .filesize>
          ${input("size-min", { placeholder: "0 bytes", type: "number", label: "File size from:" })}
          ${input("size-max", { placeholder: "indefinite", type: "number", label: "to:" })}
        </div>
        <div .option .url-parts>
          ${input("urls-exclude", { placeholder: "comma separated parts of original image URL", label: "Image URL exclude:" })}
        </div>
        <div .option .url-parts .include>
          ${input("urls-include", { placeholder: "comma separated parts of original image URL", label: "include:" })}
        </div>

        <div .option .thumbnail-selector>
          ${input("thumbnail-selector", { placeholder: "CSS for a thumbnail if it can't be found automatically", label: "Thumbnail selector:" })}
        </div>
        <div .option .original-selector>
          ${input("original-selector", { placeholder: "CSS for an original image if a thumbnail links to a HTML page", title: "Required for cases when the thumbnail refers to a full HTML page instead of a media resource", label: "Original image selector:" })}
        </div>
        <div .option .file-naming>
          ${select("file-naming", ["Title", "URL", "Original"], { label: "File naming:" })}
        </div>
        <div .option .save-folder>
          ${input("save-folder", { placeholder: "in addition to already defined", label: "Save folder:" })}
        </div>
        <div .option .filename-length>
          ${input("filename-length", { placeholder: "100", type: "number", label: "Max filename length:" })}
        </div>
      </div>
    </div>
    <div @progress-container>
      <span @current-file></span>
      <span @progress-spinner></span>
      <p>
        <span @current-count></span>
        /
        <span @total></span>
      </p>
      
      <button @stop>Stop</button>
    </div>
    <div .lower-controls>
      <div>
        <p .header @download-all>Download All</p>
        <div .options-buttons>
          <button @start>Start</button>
          <button @cancel>Cancel</button>
        </div>
      </div>
      <p .header @settings>Settings</p>
    </div>
  </div>`,
  {
    open: false,
    log: {
      _: [],
      onChange: (change, state, el) => {
        el.scrollTop = el.scrollHeight;
      },
    },
    id: 0,
    currentFile: "",
    currentCount: 0,
    total: 0,
    startingNumber: "",
    prefix: false,
    suffix: false,
    positionFrom: "",
    positionTo: "",
    typesExclude: "",
    typesInclude: "",
    urlsExclude: "",
    urlsInclude: "",
    sizeMin: "",
    sizeMax: "",
    thumbnailSelector: "",
    originalSelector: "",
    fileNaming: "",
    saveFolder: "",
    container_style: (open) => ({ display: open ? "block" : "none" }),
    options_style: (isPreparingDownload, isPreparingGallery) => ({
      display: isPreparingDownload || isPreparingGallery ? "block" : "none",
    }),
    container_class: (isPreparingDownload, isPreparingGallery) =>
      isPreparingGallery
        ? ["gallery"]
        : isPreparingDownload
          ? ["download"]
          : ["default"],
    asArchive_change: (e) => Varstor.set({ asArchive: !!e.target.value }),
    fileNaming_change: (e) => Varstor.set({ fileNaming: e.target.value }),
    prefix_change: (e) => {
      const prefix = !!e.target.value;
      Varstor.set({ suffix: !prefix, prefix });
    },
    startingNumber_keyup: (e) =>
      Varstor.set({ startingNumber: e.target.value }),
    positionFrom_keyup: (e) => Varstor.set({ positionFrom: e.target.value }),
    positionTo_keyup: (e) => Varstor.set({ positionTo: e.target.value }),
    typesExclude_keyup: (e) => Varstor.set({ typesExclude: e.target.value }),
    typesInclude_keyup: (e) => Varstor.set({ typesInclude: e.target.value }),
    urlsExclude_keyup: (e) => Varstor.set({ urlsExclude: e.target.value }),
    urlsInclude_keyup: (e) => Varstor.set({ urlsInclude: e.target.value }),
    sizeMin_keyup: (e) => Varstor.set({ sizeMin: e.target.value }),
    sizeMax_keyup: (e) => Varstor.set({ sizeMax: e.target.value }),
    filenameLength_keyup: (e) =>
      Varstor.set({ filenameLength: e.target.value }),
    originalSelector_keyup: (e) =>
      Varstor.set({ originalSelector: e.target.value }),
    thumbnailSelector_keyup: (e) =>
      Varstor.set({ thumbnailSelector: e.target.value }),
    saveFolder_keyup: (e) => Varstor.set({ saveFolder: e.target.value }),
    show_click: () => MessagePopup.openGalleryPage(),
    settings_click: () => MessagePopup.openSettings(),
    start_click: (e, { get }) => {
      MessagePopup.downloadAllOriginalImages({
        ...get(),
        imagesData: Varstor.get().imagesData,
      });
      closePopup();
    },
    cancel_click: (e, { get }) =>
      get().log.length ? closeSettings() : closePopup(),
    progressContainer_style: (total) => ({ display: total ? "flex" : "none" }),
    close_click: closePopup,
    stop_click: (e, { get }) => {
      const { id, log } = get();
      MessagePopup.stopDownloading({ id });
      log.length ? Varstor.set({ total: 0 }) : closePopup();
    },
    downloadAll_click: () => Varstor.set({ isPreparingDownload: true }),
    onChange: (changes, { set }) => {
      if (changes > 0) {
        set(Varstor.get());

        Varstor.onChange(() => {
          set(Varstor.get());
        });
      }
    },
  },
  styles.toString(),
);
