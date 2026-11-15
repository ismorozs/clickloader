import { MessageGatherAllThumbnails } from "@common/messages";
import { gatherAllThumbnails } from "@page/actions";

MessageGatherAllThumbnails.gatherAllThumbnails((message: IMessageGatherAllThumbnails) => {
  MessageGatherAllThumbnails.stop();
  return gatherAllThumbnails(message);
});
