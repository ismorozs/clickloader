import Messages from "@common/messages";
import { switchClickHandler } from "@page/actions";

if (!window.hasRun) {
  Messages.switchClickHandler(switchClickHandler);
  window.hasRun = true;
}
