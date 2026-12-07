import Varstor from "varstor";
import { MessagePopup } from "@common/messages/popup";
import Popup from "@page/ui/components/Popup/Popup";
import {
  DEFAULT_DOWNLOAD_SETTINGS,
  DEFAULT_SPECIAL_RULES,
} from "@common/consts";
import Messages from "@common/messages";
import { switchClickHandler, gatherAllThumbnails } from "@page/actions";

if (!window.hasRun) {
  await Varstor.add({
    open: false,
    log: [],
    currentFile: "",
    currentCount: 0,
    id: 0,
    total: 0,
    ...DEFAULT_SPECIAL_RULES,
    ...DEFAULT_DOWNLOAD_SETTINGS,
  });

  MessagePopup.update((newState: IMessageUpdatePopup) => {
    if (newState.log && newState.log.length) {
      const { log } = Varstor.get();
      newState.log = log.concat(newState.log);
    }

    Varstor.set(newState);
  });

  Popup.asPopup();

  Messages.switchClickHandler(switchClickHandler);
  Messages.gatherAllThumbnails(gatherAllThumbnails);
  window.hasRun = true;
}
