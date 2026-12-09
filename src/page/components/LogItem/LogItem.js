import create from "simple-els";
import { MessagePopup } from "@common/messages/popup";
import { isHTTPUrl } from "@common/helpers";
import { PAGES } from "@common/consts";

export default create(
  `
  <li @item>
    <span @bullet></span>
    <div @text-container >
      <p @text></p>
      <p @subtext ></p>
    </div>
  </li>
`,
  {
    item_class: (downloadId) => (downloadId ? ["success"] : ["error"]),
    text_html: (text) =>
      text &&
      text
        .map((text) =>
          isHTTPUrl(text)
            ? `<a href="${text}" target="_blank">${text}</a>`
            : `<span>${text}</span>`,
        )
        .join("</br>"),
    textContainer_click: (e, { get }) => {
      const { downloadId } = get();
      if (get().downloadId) {
        MessagePopup.showDownload({ downloadId });
        return;
      }
    },
    bullet_class: (downloadId) => (downloadId ? ["checkmark"] : ["circle"]),
    subtext_html: (subtext) => subtext ? `<span>${subtext.text}</span>` : "",
    subtext_style: (subtext) => ({ display: subtext ? "block" : "none" }),
    subtext_click: (subtext) =>
      subtext.link === PAGES.SETTINGS
        ? MessagePopup.openSettings()
        : MessagePopup.openGalleryPage(),
  },
  `.item {
      padding: 5px;
      margin-left: 23px;
      position: relative;
      color: #005A9C;
      font-size: 14px;
      line-height: 1.4;
      list-style: none;
    }

    .checkmark {
      display: inline-block;
      transform: rotate(45deg);
      height: 10px;
      width: 4px; 
      border-bottom: 3px solid #78b13f;
      border-right: 3px solid #78b13f;
      position: absolute;
      top: 6px;
      left: -12px;
    }

    .circle {
      height: 8px;
      width: 8px;
      background-color: #7C0A02;
      border-radius: 50%;
      position: absolute;
      top: 12px;
      left: -13px;
    }

    .text-container {
      margin: 0;
    }

    .text, .subtext {
      margin: 0;
    }

    .subtext {
      margin-top: 5px;
    }

    .error {
      color: #7C0A02;
    }

    .error a {
      color: #CE2029;
    }

    .success:hover .text, .subtext:hover {
      text-decoration: underline;
      cursor: pointer;
    }
  `,
);
