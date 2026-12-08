import create from 'simple-els';

export default create(
  `
  <div .card>
    <span @num></span>
    <div .container>
      <a @link target="_blank">
        <img @image />
      </a>
      <p .url-container>
        <a @thumbnail-link target="_blank" >Thumbnail url</a>
        <span @url .full-url></span>
      </p>
      <p .url-container>
        <a @original-link target="_blank" >Link</a>
        <span @href .full-url></span>
      </p>
    </div>
  </div>  
`,
  {
    url_text: (url) => url,
    href_text: (href) => (href ? href : "None"),
    num_text: (num) => `${num}.`,
    link_attrs: (href) => ({ href }),
    image_attrs: (url) => ({
      src: url,
      title: url,
    }),
    originalLink_attrs: (href) => ({ href }),
    thumbnailLink_attrs: (url) => ({ href: url }),
  },
  `
    .card {
      display: flex;
      align-items: top;
      position: relative;
      margin-left: 20px;
      margin-bottom: 20px;
      max-width: 220px;
      gap: 5px;
    }

    .image {
      max-height: 220px;
      max-width: 220px;
    }

    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .url-container {
      position: relative;
      margin: 0px 5px;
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

    .url-container:hover {

    }

    .url-container:hover .full-url {
      display: block;
    }
  `,
);