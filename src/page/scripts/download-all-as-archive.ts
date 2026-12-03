const browser = require("webextension-polyfill/dist/browser-polyfill.min");
const JSZip = require("jszip");

import { getFileName, extractExtension } from "../../common/helpers";
import { DOWNLOAD_STATUS } from "../../common/consts";
import Popup from "../ui/download-popup";

export async function downloadAllAsArchive(pageData: any) {
  // const zip = new JSZip();
  // const { originalUrls } = pageData;
  // const { title } = originalUrls[0];

  // for (let i = 0; i < originalUrls.length; i++) {
  //   if (!Popup.inProgress()) {
  //     return;
  //   }

  //   const idx = i + 1;
  //   const [fileName, downloadUrl] = getFileName(originalUrls[i], naming, idx);
  //   const extension = extractExtension(downloadUrl);

  //   Popup.update(idx, `${DOWNLOAD_STATUS.DOWNLAODING}${downloadUrl}`);

  //   try {
  //     const file = await fetch(downloadUrl).then((res) => res.arrayBuffer());
  //     zip.file(`${fileName}.${extension}`, file);
  //   } catch (e) {
  //     Popup.error(`${e} ${downloadUrl}`);
  //   }
  // }

  // const zipData = await zip.generateAsync({
  //   type: "blob",
  //   streamFiles: true,
  // });

  // const link = document.createElement("a");
  // link.href = window.URL.createObjectURL(zipData);
  // link.download = `${title}.zip`;
  // link.click();

  // Popup.update(0);
}
