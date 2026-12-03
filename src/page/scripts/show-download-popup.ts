import { MessagePopup } from "@common/messages";

import Popup from "../ui/download-popup";

const onStop = async () => {
  await MessagePopup.stopDownloading();
  await MessagePopup.stop();
}

MessagePopup.build((message: IMessagePopupBuild) => Popup.build({ ...message, onStop }));

MessagePopup.updateProgress((message: IMessagePopupUpdateProgress) => {
  Popup.update(message);
  
  if (!message.count) {
    MessagePopup.stop();
  }
});