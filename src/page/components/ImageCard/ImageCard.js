import Varstor from "varstor";
import create from "simple-els";
import Messages from "@common/messages";
import { EXTENSION_TECH_NAME } from "@common/consts";

export default create(
  `
  <div .card>
    <div .container>
      
      <a @link>
        <img @image />
      </a>
      <button @download title="Download"></button>
    </div>
    <div .url-containers>
      <span @num></span>
        <p .url-container>
          <a @thumbnail-link target="_blank" >Thumbnail URL</a>
          <span @url .full-url></span>
        </p>/<p .url-container>
          <a @original-link target="_blank" >link</a>
          <span @href .full-url></span>
        </p>
      </div>
  </div>
`,
  {
    url_text: (url) => url,
    href_text: (href) => (href ? href : "None"),
    num_text: (num) => `${num + 1}.`,
    link_attrs: (href) => ({ [`data-${EXTENSION_TECH_NAME}`]: href }),
    image_attrs: (url) => ({
      src: url,
      title: url,
    }),
    originalLink_attrs: (href) => ({ href }),
    thumbnailLink_attrs: (url) => ({ href: url }),
    download_click: (e, { get }) => {
      const { imagesData } = Varstor();
      const { url, href } = get();
      const index = imagesData.findIndex(
        ({ thumbnail, original }) =>
          thumbnail.url === url && original.href === href,
      );
      const imageData = imagesData[index];
      imageData.orderedNumber = index + 1;
      Messages.saveContent(imageData);
    },
  },
  `
    .card {
      display: flex;
      align-items: top;
      flex-direction: column;
      position: relative;
      margin-left: 20px;
      margin-bottom: 20px;
      gap: 5px;
    }

    .image {
      max-height: 220px;
      max-width: 220px;
    }

    .container {
      display: flex;
      align-items: top;
      gap: 4px;
      position: relative;
    }

    .url-containers {
      display: flex;
      justify-content: center;
    }

    .url-container {
      position: relative;
      margin: 0px 5px;
      padding-bottom: 4px;
    }

    .full-url {
      display: none;
      margin-top: 5px;
      position: absolute;
      z-index: 9999;
      top: 20px;
      left: 0px;
      background-color: white;
      padding: 4px;
      border: 1px solid black;
    }

    .url-container:hover .full-url {
      display: block;
    }

    .download {
      cursor: pointer;
      text-align: center;
      width: 32px;
      height: 32px;
      background: url(/icons/32.png) no-repeat;
      border: none;
      opacity: 0.7;
      position: absolute;
      top: 3px;
      left: 3px;
      transition: opacity ease 200ms;
      position: absolute;
    }
    
    .download:hover {
      opacity: 0.9;
    }
  `,
);
