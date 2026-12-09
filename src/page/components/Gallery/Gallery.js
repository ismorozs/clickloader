import Varstor from "varstor";
import create from "simple-els";
import Messages from "@common/messages";
import ImageCard from "../ImageCard/ImageCard";
import { downloadOptionSplit, isIncluded } from "@common/helpers";
import { EXTENSION_NAME } from "@common/consts";
import { input } from "@page/helpers";

export default create(
  (_) =>
    `
  <div .main>
    <h1 .title>All images for <span @title></span></h1>
    <div .href>URL: <span @href></span></div>

    <div .option .url-filters>
      ${input("thumbnail-urls-exclude", { placeholder: "comma separated parts of thumbnail image URL", label: "Thumbnail URL exclude: " })}
      ${input("thumbnail-Urls-include", { placeholder: "comma separated parts of thumbnail image URL", label: "include: " })}
    </div>
    <div .option .link-filters>
      ${input("original-href-exclude", { placeholder: "comma separated parts of thumbnail link", label: "link exclude: " })}
      ${input("original-href-include", { placeholder: "comma separated parts of thumbnail link", label: "include: " })}
    </div>

    <div .total>Found total: <span @total></span>, displayed: <span @count></span></div>
    <div .images>
      ${_(ImageCard, (filteredImagesData) =>
        filteredImagesData.map(({ thumbnail, original }, i) => ({
          url: thumbnail.url,
          href: original.href,
          num: i,
        })),
      )}
    </div>
  </div>  
`,
  {
    imagesData: [],
    title: "",
    href: "",
    total: "",
    count: "",
    thumbnailUrlsExclude: "",
    thumbnailUrlsInclude: "",
    originalHrefExclude: "",
    originalHrefInclude: "",

    filteredImagesData: (
      imagesData,
      thumbnailUrlsExclude,
      thumbnailUrlsInclude,
      originalHrefExclude,
      originalHrefInclude,
    ) => {
      const includedUrls = downloadOptionSplit(thumbnailUrlsInclude);
      const excludedUrls = downloadOptionSplit(thumbnailUrlsExclude);
      const includedHref = downloadOptionSplit(originalHrefInclude);
      const excludedHref = downloadOptionSplit(originalHrefExclude);

      return imagesData.filter(({ thumbnail, original }) => {
        if (
          isIncluded(thumbnail.url, excludedUrls) ||
          (includedUrls.length && !isIncluded(thumbnail.url, includedUrls)) ||
          isIncluded(original.href, excludedHref) ||
          (includedHref.length && !isIncluded(original.href, includedHref))
        ) {
          return false;
        }
        return true;
      });
    },

    thumbnailUrlsExclude_keyup: (e) =>
      Varstor.set({ thumbnailUrlsExclude: e.target.value }),
    thumbnailUrlsInclude_keyup: (e) =>
      Varstor.set({ thumbnailUrlsInclude: e.target.value }),
    originalHrefExclude_keyup: (e) =>
      Varstor.set({ originalHrefExclude: e.target.value }),
    originalHrefInclude_keyup: (e) =>
      Varstor.set({ originalHrefInclude: e.target.value }),

    title_text: (imagesData) => imagesData?.[0]?.thumbnail.title,
    href_text: (imagesData) => imagesData?.[0]?.thumbnail.href,
    total_text: (imagesData) => `${imagesData?.length} items`,
    count_text: (filteredImagesData) => `${filteredImagesData?.length} items`,

    onChange: async (changes, { set }) => {
      if (changes > 0) {
        Varstor.onChange(() => set(Varstor.get()));

        const galleryData = await Messages.getGalleryData();
        const { title, href } = galleryData.imagesData[0].thumbnail;
        document.location.title = `${EXTENSION_NAME} - ${title}`;

        Varstor.set({ ...galleryData, pageHref: href, pageTitle: title });
      }
    },
  },
  `
    .main {
      font-family: "Open Sans", sans-serif;
    }

    .title {
      font-size: 30px;
      margin-top: 10px;
      margin-bottom: 10px;
    }

    .href {
      font-size: 18px;
      margin-top: 10px;
      margin-bottom: 15px;
    }

    .filters-container {
      font-size: 18px;
      margin-top: 10px;
      margin-bottom: 10px;
    }

    .total {
      margin-top: 15px;
    }

    .images {
      margin-left: 20px;
      margin-rigth: 20px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 20px;
      padding-top: 20px;
    }

    .url-filters {
      margin-bottom: 0;
    }

    .link-filters {
      padding-left: 76px;
      margin-bottom: 10px;
    }

    .option {
      font-size: 18px;
    }

    .option-label {
      display: inline-block;
      margin-top: 0;
      margin-bottom: 0;
    }

    .option-input {
      border-bottom: 2px solid black;
      display: inline-block;
      margin-top: 5px;
      margin-bottom: 5px;
      margin-right: 5px;
    }

    .option-input input {
      border: none;
      -webkit-appearance: none;
      appearance: none;
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      font: inherit;
      color: inherit;
      width: 390px;
    }

    .option-input input:focus {
      outline: none;
    }


    p:has(input:focus) {
      border-bottom-color: #0040ff;
    }
  `,
);
