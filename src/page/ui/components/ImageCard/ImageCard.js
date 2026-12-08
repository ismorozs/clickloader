import create from 'simple-els';

export default create(
  `
  <div .card>
    <span @num></span>.
    <a @link target="_blank">
      <img @image />
    </a>
    <a @original-link target="_blank" >Original link</a>
    <a @thumbnail-link target="_blank" >Thumbnail link</a>
  </div>  
`,
  {
    link_attrs: (href) => ({ href, title: href }),
    image_attrs: (url) => ({
      src: url,
      title: url,
    }),
    originalLink_attrs: (href) => ({ href, title: href }),
    thumbnailLink_attrs: (url) => ({ href: url, title: url }),
  },
  `
    .card {
      display: flex;
      flex-direction: column;
    }
    .image {
      max-height: 200px;
      max-width: 200px;
    }
  `,
);