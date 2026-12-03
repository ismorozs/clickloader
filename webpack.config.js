const path = require('path');
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
  entry: {
    "background-script": "./src/background-script.ts",
    "page-script": "./src/page-script.ts",
    options: "./src/options.js",
    "images-gallery": "./src/images-gallery/images-gallery.js",
    "gather-all-thumbnails": "./src/page/scripts/gather-all-thumbnails.ts",
    "get-original-url": "./src/page/scripts/get-original-url.ts",
    "show-download-popup": "./src/page/scripts/show-download-popup.ts",
  },

  output: {
    path: path.resolve(__dirname, "extension"),
    filename: (chunkData) => {
      switch (chunkData.chunk.name) {
        case "options":
          return `./options/options.js`;

        default:
          return `./${chunkData.chunk.name}.js`;
      }
    },
  },

  mode: "development",
  watch: true,

  stats: {
    colors: true,
  },

  devtool: false,

  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/i,
        loader: "ts-loader",
        exclude: /node_modules|\.d\.ts$/,
      },
      {
        test: /\.d\.ts$/,
        loader: "ignore-loader",
      },
    ],
  },

  resolve: {
    extensions: [".ts", ".js", ".d.ts"],
    alias: {
      "@page": path.resolve(__dirname, "src/page"),
      "@background": path.resolve(__dirname, "src/background"),
      "@common": path.resolve(__dirname, "src/common"),
    },
  },

  plugins: [
    new CopyPlugin({
      patterns: [
        createCopyPattern("icons"),
        createCopyPattern("options"),
        createCopyPattern("images-gallery"),
        createCopyPattern("manifest.json"),
      ],
    }),
  ],
};

function createCopyPattern(endPoint) {
  return {
    from: path.resolve(__dirname, 'src', endPoint),
    to: path.resolve(__dirname, 'extension', endPoint),
    filter: (path) => !path.endsWith('.js'),
  };
}
