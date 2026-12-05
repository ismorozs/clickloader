import Varstor from 'varstor';
import { MessagePopup } from "@common/messages/popup";
import Popup from '@page/ui/components/Popup';

await Varstor.add({
  open: true,
  log: [],
  currentFile: "",
  currentCount: 0,
  id: 0,
  total: 0,
  isDownloading: false,
});

MessagePopup.update((newState: IMessageUpdatePopup) => {
  if (newState.log) {
    const { log } = Varstor.get();
    newState.log = log.concat(newState.log);
  }

  Varstor.set(newState)
});

Popup.asPopup();
