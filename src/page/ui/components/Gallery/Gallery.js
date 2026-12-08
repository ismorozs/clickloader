import Varstor from "varstor";
import create from "simple-els";
import Messages from "@common/messages";
import ImageCard from "../ImageCard/ImageCard";

const THUMBNAIL_FILTER_TEXTS = {
  thumbnailSelector: { full: "selector:", short: "thumbnail selector:" },
  thumbnailUrlsExclude: { full: "image URL ignored", short: ", ignored" },
  thumbnailUrlsInclude: {
    full: "image URL required",
    short: ", required",
    peerProp: "thumbnailUrlsExclude",
  },
  originalHrefExclude: { full: "link ignored", short: ", ignored" },
  originalHrefInclude: {
    full: "link required",
    short: ", required",
    peerProp: "originalHrefExclude",
  },
};

export default create(
  (_) =>
    `
  <div .main>
    <div .title>Images for <span @title></span></div>
    <div .href>URL: <span @href></span></div>
    <div @filters-container>Thumbnail <span @filters></span></div>
    <div .total>Found total: <span @count></span></div>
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
    count: (imagesData) => `${imagesData?.length} items`,
    filtersContainer_style: (options) => ({
      display: Object.keys(THUMBNAIL_FILTER_TEXTS).some(
        (filter) => options[filter]?.length,
      )
        ? "block"
        : "none",
    }),
    filters_html: (options) => {
      const text = [];
      for (const [key, value] of Object.entries(options)) {
        if (THUMBNAIL_FILTER_TEXTS[key] && value.length) {
          const { full, short, peerProp } = THUMBNAIL_FILTER_TEXTS[key];
          const keyText = options[peerProp]?.length ? short : full;
          text.push(`${keyText}: <strong>${value}</strong>`);
        }
      }
      return text.join(", ");
    },

    onChange: async (changes, { set }) => {
      if (changes > 0) {
        Varstor.onChange(() => set(Varstor.get()));

        const { id } = await browser.tabs.getCurrent();
        const galleryData = await Messages.setupGallery({ id });
        const { title, href } = galleryData.imagesData[0].thumbnail;
        
        Varstor.set({ ...galleryData, pageHref: href, pageTitle: title });
      }
    },
  },
  `
    .title {
      font-size: 32px;
      margin-top: 10px;
      margin-bottom: 10px;
    }

    .href {
      font-size: 18px;
      margin-top: 10px;
      margin-bottom: 10px;
    }

    .filters-container {
      font-size: 18px;
      margin-top: 10px;
      margin-bottom: 10px;
    }

    .images {
      border-top: 2px solid black;
      margin-left: 20px;
      margin-rigth: 20px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 20px;
      padding-top: 20px;
    }
  `,
);
