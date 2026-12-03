import { MessageGatherAllThumbnails } from "@common/messages";
import { gatherAllThumbnails } from "@page/actions";

MessageGatherAllThumbnails((message: IMessageGatherAllThumbnails) => {
  MessageGatherAllThumbnails.stop();
  return gatherAllThumbnails(message);
});
