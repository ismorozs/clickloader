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
    <div @download-options>
      <p .options-header>Download All Options <span @as-archive></span></p>
      <div>
        <div .option title='if naming options is not "Original"'>
          <p>Start numerical naming from:</p>
          <p .option-input><input @first-number placeholder="1" type="number" /></p>
        </div>
        <div .option>
          <p>Downloading from n-th found file:</p>
          <p .option-input><input @first-file-number placeholder="1" type="number" /></p>
        </div>
        <div .option title="coma or space separated file extensions, like: svg, gif...">
          <p>Formats ignore:</p>
          <p .option-input><input @formats-ignore /></p>
          <p>include:</p>
          <p .option-input><input @formats-include /></p>
        </div>
        <div .option>
          <p>File size from:</p>
          <p .option-input><input @filesize-min placeholder="0 bytes" type="number" /></p>
          <p>to:</p>
          <p .option-input><input @filesize-max placeholder="infinite" type="number" /></p>
        </div>
      </div>
      <div .options-buttons>
        <button @start>Start</button>
        <button @cancel>Cancel</button>
      </div>
    </div>
    <div @progress-container>
      <span @current-file></span>
      <span @progress-spinner>Loading...</span>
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
    firstNumber: "",
    firstFileNumber: "",
    formatsIgnore: "",
    formatsInclude: "",
    filesizeMin: "",
    filesizeMax: "",
    container_style: (open) => ({ display: open ? "block" : "none" }),
    downloadOptions_style: (isPreparing) => ({
      display: isPreparing ? "block" : "none",
    }),
    asArchive_text: (asArchive) => (asArchive ? "(as archive)" : ""),
    firstNumber_keyup: (e) => Varstor.set({ firstNumber: e.target.value }),
    firstFileNumber_keyup: (e) =>
      Varstor.set({ firstFileNumber: e.target.value }),
    formatsIgnore_keyup: (e) => Varstor.set({ formatsIgnore: e.target.value }),
    formatsInclude_keyup: (e) =>
      Varstor.set({ formatsInclude: e.target.value }),
    filesizeMin_keyup: (e) => Varstor.set({ filesizeMin: e.target.value }),
    filesizeMax_keyup: (e) => Varstor.set({ filesizeMax: e.target.value }),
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

    .download-options {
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

    .option-input input:focus {
      outline: none;
    }

    .options-buttons {
      display: flex;
      gap: 7px;
      margin-top: 18px;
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

    .start:active, .cancel:active, .stop:active {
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
