import Varstor from "varstor";
import create from "simple-els";
import Messages from "@common/messages";
import ImageCard from "../ImageCard/ImageCard";

const THUMBNAIL_FILTER_TEXTS = {
  thumbnailSelector: { full: "selector:", short: "thumbnail selector:" },
  thumbnailUrlsExclude: { full: "image URL parts ignored", short: ", ignored" },
  thumbnailUrlsInclude: {
    full: "image URL parts required",
    short: ", required",
    peerProp: "thumbnailUrlsExclude",
  },
  originalHrefExclude: { full: "link parts ignored", short: ", ignored" },
  originalHrefInclude: {
    full: "link parts required",
    short: ", required",
    peerProp: "originalHrefExclude",
  },
};

export default create(
  (_) =>
    `
  <div .main>
    <p @title>Images found for <span @title></span></p>
    <p>URL: <span @href></span></p>
    <p>Total found: <span @count></span></p>
    <p @filters-container>Thumbnail <span @filters></span></p>
    <div .images>
      ${_(ImageCard, (imagesData) => imagesData.map(({ thumbnail, original }, i) => ({ url: thumbnail.url, href: original.href, num: i })))}
    </div>
  </div>  
`,
  {
    imagesData: [],
    options: { _: {} },
    title: "",
    href: "",
    count: "",
    filters: "",

    title_text: (imagesData) => imagesData?.[0]?.thumbnail.title,
    href_text: (imagesData) => imagesData?.[0]?.thumbnail.href,
    count: (imagesData) => imagesData?.length,
    filtersContainer_style: (options) => ({
      display: Object.keys(THUMBNAIL_FILTER_TEXTS).some(
        (filter) => options[filter]?.length,
      )
        ? "block"
        : "none",
    }),
    filters_text: (options) => {
      const text = [];
      for (const [key, value] of Object.entries(options)) {
        if (THUMBNAIL_FILTER_TEXTS[key] && value.length) {
          const { full, short, peerProp } = THUMBNAIL_FILTER_TEXTS[key];
          const keyText = options[peerProp]?.length ? short : full;
          text.push(`${keyText}: ${value}`);
        }
      }
      return text.join(", ");
    },

    onChange: async (changes, { set }) => {
      if (changes > 0) {
        Varstor.onChange(() => set(Varstor.get()));

        const { id } = await browser.tabs.getCurrent();
        const galleryData = await Messages.setupGallery({ id });
        Varstor.set({ ...galleryData });
      }
    },
  },
  `
    .images {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
  `,
);
