import Varstor from "varstor";
import create from "simple-els";
import { MessagePopup } from "@common/messages/popup";
import { DEFAULT_DOWNLOAD_SETTINGS, EXTENSION_NAME } from "@common/consts";
import LogItem from "./LogItem";

function closePopup () {
  Varstor.set({ open: false, total: 0, log: [], ...DEFAULT_DOWNLOAD_SETTINGS });
}

function closeSettings () {
  Varstor.set(DEFAULT_DOWNLOAD_SETTINGS);
}

export default create(
  (_) =>
    `<div @container>
    <div .topbar>
      <div .extension-name>${EXTENSION_NAME}</div>
      <div @close title="Close"></div>
    </div>
    <ul @log>
      ${_(LogItem, (log) => log)}
    </ul>
    <div @options>
      <p .options-header .download-header>
        Download All
        <select @as-archive>
          <option value="true">As Archive</option>
          <option value="">Raw</option>
        </select>
      </p>
      <p .options-header .gallery-header>Find and open images in gallery</p>
      <div>
        <div .option .start-prefix title='if naming options is not "Original"'>
          <p>Start numerical prefixing from:</p>
          <p .option-input><input @start-prefix placeholder="1. " type="number" /></p>
        </div>
        <div .option .fileposition>
          <p>Download found files from:</p>
          <p .option-input><input @position-from placeholder="first" type="number" /></p>
          <p>to: </p>
          <p .option-input><input @position-to placeholder="last" type="number" /></p>
        </div>
        <div .option .filetypes title="comma or space separated file extensions, like: svg, gif...">
          <p>File types ignore:</p>
          <p .option-input><input @types-exclude placeholder="comma separated" /></p>
          <p>include:</p>
          <p .option-input><input @types-include placeholder="file extensions" /></p>
        </div>
        <div .option .filesize>
          <p>File size from:</p>
          <p .option-input><input @size-min placeholder="0 bytes" type="number" /></p>
          <p>to:</p>
          <p .option-input><input @size-max placeholder="indefinite" type="number" /></p>
        </div>
        <div .option .url-parts>
          <p>Url parts exclude:</p>
          <p .option-input><input @urls-exclude placeholder="comma separated strings" /></p>
        </div>
        <div .option .url-parts .url-parts-include>
          <p>include:</p>
          <p .option-input><input @urls-include placeholder="comma separated strings" /></p>
        </div>

        <div .option .thumbnail-selector>
          <p >Thumbnail selector:</p>
          <p .option-input><input @thumbnail-selector placeholder="CSS for a thumbnail if it can't be found automatically" /></p>
        </div>
        <div .option .original-selector>
          <p >Original image selector:</p>
          <p .option-input><input @original-selector placeholder="CSS for an original image if a thumbnail links to a HTML page" title="Required for cases when the thumbnail refers to a full HTML page instead of a media resource" /></p>
        </div>
        <div .option .file-naming>
          <p >File naming:</p>
          <p .option-input>
            <select @file-naming>
              ${["Title", "URL", "Original"].map((option) => `<option>${option}</option>`)}
            </select>
          </p>
        </div>
        <div .option .save-folder>
          <p >Save folder:</p>
          <p .option-input><input @save-folder placeholder="in addition to already defined" /></p>
        </div>
      </div>
      <div .options-buttons>
        <button @start>Start</button>
        <button @find>Find</button>
        <button @cancel>Cancel</button>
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
  </div>`,
  {
    open: false,
    log: {
      _: [],
      onChange: (change, state, el) => {
        el.scrollTop = el.scrollHeight;
      },
    },
    currentFile: "",
    currentCount: 0,
    total: 0,
    startPrefix: "",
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
    options_style: (isPreparing, isForGallery) => ({
      display: isPreparing || isForGallery ? "block" : "none",
    }),
    options_class: (isForGallery) =>
      isForGallery ? ["gallery"] : ["download"],
    asArchive_change: (e) => Varstor.set({ asArchive: !!e.target.value }),
    fileNaming_change: (e) => Varstor.set({ fileNaming: e.target.value }),
    startPrefix_keyup: (e) => Varstor.set({ startPrefix: e.target.value }),
    positionFrom_keyup: (e) => Varstor.set({ positionFrom: e.target.value }),
    positionTo_keyup: (e) => Varstor.set({ positionTo: e.target.value }),
    typesExclude_keyup: (e) => Varstor.set({ typesExclude: e.target.value }),
    typesInclude_keyup: (e) => Varstor.set({ typesInclude: e.target.value }),
    urlsExclude_keyup: (e) => Varstor.set({ urlsExclude: e.target.value }),
    urlsInclude_keyup: (e) => Varstor.set({ urlsInclude: e.target.value }),
    sizeMin_keyup: (e) => Varstor.set({ sizeMin: e.target.value }),
    sizeMax_keyup: (e) => Varstor.set({ sizeMax: e.target.value }),
    originalSelector_keyup: (e) =>
      Varstor.set({ originalSelector: e.target.value }),
    thumbnailSelector_keyup: (e) =>
      Varstor.set({ thumbnailSelector: e.target.value }),
    saveFolder_keyup: (e) => Varstor.set({ saveFolder: e.target.value }),
    find_click: (e, { get }) => {
      MessagePopup.openGalleryPage(get());
      closePopup();
    },
    start_click: (e, { get }) => {
      MessagePopup.downloadAllOriginalImages({ options: get() });
      get().log.length ? closeSettings() : closePopup();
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
    onChange: (changes, { set }) => {
      if (changes > 0) {
        set(Varstor.get());

        Varstor.onChange(() => {
          set(Varstor.get());
        });
      }
    },
  },
  ` 
    .container {
      font-family: "Open sans", sans-serif;
      color: black;
      z-index: 9999;
      top: unset !important;
      left: unset !important;
      transform: unset !important;
      bottom: 20px !important;
      right: 20px !important;
      text-align: left;
      display: flex;
      flex-direction: column;
      background: white;
      padding: 15px;
      padding-bottom: 10px;
      gap: 5px;
      border-radius: 20px;
      border: 5px solid rgb(254, 119, 9);
    }

    @keyframes spinnerAnimation {
      to{
        transform: rotate(1turn)
      }
    }

    .topbar {
      position: relative;
      display: flex;
      margin-bottom: 6px;
    }

    .extension-name {
      font-size: 18px;
      border-bottom: 1px solid black;
    }

    .log {
      padding: 0;
      margin: 0;
      margin-bottom: 10px;
      max-height: 66vh;
      overflow: auto;
    }

    .close {
      width: 18px;
      height: 18px;
      padding: 0px;
      border: none;
      position: absolute;
      top: -4px;
      right: 0px;
      background-color: transparent;
    }

    .close::before, .close::after {
      content: '';
      display: block;
      position: absolute;
      background: black;
      cursor: pointer;
      width: 100%;
    }

    .close::before, .close::after {
      background: DarkRed;
      height: 4px;
      top: 12px;
    }

    .close:hover::before, .close:hover::after {
      background: OrangeRed;
    }

    .close::before {
      transform: rotate(45deg);
    }

    .close::after {
      transform: rotate(-45deg);
    }

    .options {
      display: flex;
      flex-direction: row;
    }

    .options-header {
      font-size: 18px;
      border-bottom: 1px solid black;
      margin-top: 12px;
      margin-bottom: 12px;
      display: inline-block;
    }

    .gallery .download-header, .gallery .save-folder, .gallery .file-naming, .gallery .filetypes, .gallery .filesize, .gallery .fileposition, .gallery .start-prefix, .gallery .original-selector, .gallery .start {
      display: none;
    }

    .download .gallery-header, .download .find {
      display: none;
    }

    .as-archive {
      font-size: 16px;
    }

    .option {
      display: flex;
      gap: 5px;
      align-items: center;
    }

    .option p {
      margin-top: 4px;
      margin-bottom: 7px;
      font-size: 16px;
    }

    .option p:has(input:focus) {
      border-bottom-color: #0040ff;
    }

    .option-input {
      border-bottom: 2px solid black;
    }

    .option-input input {
      border: none;
      -webkit-appearance: none;
      appearance: none;
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      font: inherit;
      color: inherit;
      width: 100px;
    }

    .fileposition input {
      width: 80px !important;
    }

    .filesize input {
      width: 140px !important;
    }

    .filetypes input {
      width: 160px !important;
    }

    .file-naming .option-input {
      border-bottom-width: 0;
    }

    .file-naming select {
      font-size: 16px;
    }

    .url-parts input {
      width: 360px;
    }

    .url-parts-include {
      padding-left: 68px;
    }

    .option.thumbnail-selector {
      margin-top: 10px;
    }

    .original-selector input, .save-folder input, .thumbnail-selector input {
      width: 460px;
    }

    .option-input input:focus {
      outline: none;
    }

    .options-buttons {
      display: flex;
      gap: 7px;
      margin-top: 19px;
      margin-bottom: 5px;
    }

    .start:hover {
      color: #3CB371;
      border-color: #3CB371;
    }

    .cancel:hover {
      color: rgb(254, 119, 9);
      border-color: rgb(254, 119, 9);
    }

    .start:active, .cancel:active, .stop:active, .close:active {
      transform: scale(1.02);
    }

    .options-buttons button, .stop {
      display: inline-block;
      text-align: center;
      background: none;
      font-size: 18px;
      min-width: 68px;
      box-sizing: border-box;
      padding: 5px 8px;
      vertical-align: bottom;
      width: 90px;
      align-self: end;
      background-color: white;
      border: 2px solid black;
      cursor: pointer;
      position: relative;
      top: -2px;
    }

    .stop:hover {
      border-color: #dc0000;
      color: #dc0000;
    }

    .progress-container {
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      margin-top: 10px;
      margin-right: 3px;
      gap: 15px;
    }

    .progress-container p {
      margin: 0;
    }

    .progress-spinner {
      margin-top: 5px;
      width: 20px;
      padding: 8px;
      aspect-ratio: 1;
      border-radius: 50%;
      background: rgb(254, 119, 9);
      --_m: 
        conic-gradient(#0000 10%,#000),
        linear-gradient(#000 0 0) content-box;
      -webkit-mask: var(--_m);
              mask: var(--_m);
      -webkit-mask-composite: source-out;
              mask-composite: subtract;
      animation: spinnerAnimation 1.5s infinite linear;
    }
  `,
);
