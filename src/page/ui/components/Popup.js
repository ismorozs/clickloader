import Varstor from "varstor";
import create from "simple-els";
import { MessagePopup } from "@common/messages/popup";
import { EXTENSION_NAME } from "@common/consts";
import LogItem from './LogItem';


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
    container_style: (open) => ({ display: open ? "block" : "none" }),
    progressContainer_style: (total) => ({ display: total ? "flex" : "none" }),
    close_click: () => {
      Varstor.set({ open: false, total: 0, log: [] });
    },
    stop_click: (e, { get }) => {
      const { id, log } = get();
      MessagePopup.stopDownloading({ id });
      Varstor.set({ total: 0 });
      if (!log.length) {
        Varstor.set({ open: false });
      }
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
      padding: 10px;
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

    .stop {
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
