import { MessageGatherAllThumbnails } from "@common/messages/thumbnails";
import { gatherAllThumbnails } from "@page/actions";

if (!window.thumbnailsScriptRun) {
  MessageGatherAllThumbnails(gatherAllThumbnails);
  window.thumbnailsScriptRun = true;
}
