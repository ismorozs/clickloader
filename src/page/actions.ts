import { EXTENSION_TECH_NAME } from "@common/consts";
import Messages from "@common/messages";
import Varstor from 'varstor';

const REDUNDANT_ELEMENTS = ["SCRIPT", "IFRAME"];

export function switchClickHandler(data: IMessageSwitchClickHandler) {
  if (window.saveMethod !== data.saveMethod) {
    document.body.removeEventListener(
      window.saveMethod as keyof HTMLElementEventMap,
      sendImageUrl,
    );
  }

  const operation = data.active ? "add" : "remove";
  const listenerMutation = operation + "EventListener";
  document.body[listenerMutation as keyof HTMLElement](
    data.saveMethod,
    sendImageUrl,
  );

  window.saveMethod = data.saveMethod;
}

function sendImageUrl(e: Event) {
  if (window.saveMethod === "mousedown" && !(e as MouseEvent).shiftKey) {
    return;
  }

  const { thumbUrl, originalHref } = extractSrc(e.target as HTMLMediaElement);
  if (thumbUrl || originalHref) {
    const { pageHref, pageTitle } = Varstor.get();
    Messages.saveContent({
      thumbnail: {
        title: pageTitle || document.title,
        url: thumbUrl,
        href: pageHref || document.location.href,
      },
      original: {
        href: originalHref,
      },
    });
  }
}

function extractSrc(el: HTMLMediaElement) {
  let url;

  const testEl = document.createElement(el.tagName) as HTMLMediaElement;
  const possibleSources = el.querySelectorAll("source");
  if (possibleSources.length) {
    for (let i = 0; i < possibleSources.length; i++) {
      const source = possibleSources[i];

      if (!!testEl.canPlayType(source.type)) {
        url = source.src;
        break;
      }
    }

    if (!url) {
      url = possibleSources[0].src;
    }
  } else {
    url = el.src;
  }

  const a = el.closest("a");
  const originalHref = a && a.href || a?.dataset?.[EXTENSION_TECH_NAME];

  return { thumbUrl: url, originalHref };
}

export function gatherAllThumbnails({
  thumbnailSelector,
}: IMessageGatherAllThumbnails) {
  const { pageHref, pageTitle } = Varstor.get();
  const imageSelector = thumbnailSelector || "[src]";

  return Array.from(document.querySelectorAll(imageSelector))
    .filter((el) => {
      return !REDUNDANT_ELEMENTS.includes(el.nodeName);
    })
    .map((img) => {
      const a = img.closest("a");

      return {
        thumbnail: {
          url: (img as HTMLMediaElement).src,
          href: pageHref || document.location.href,
          title: pageTitle || document.title,
        },
        original: {
          href: a && a.href || a?.dataset?.[EXTENSION_TECH_NAME],
        },
      };
    });
}
