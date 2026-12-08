const path = require('path');
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
  entry: {
    "background-script": "./src/background-script.ts",
    "page-script": "./src/page-script.ts",
    options: "./src/options/index.js",
    "images-gallery": "./src/images-gallery/images-gallery.ts",
    "get-original-url": "./src/page/scripts/get-original-url.ts",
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
        test: /\.css$/i,
        use: ["css-loader"],
      },
      {
        test: /\.html$/,
        loader: "html-loader",
      },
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
    from: path.resolve(__dirname, "src", endPoint),
    to: path.resolve(__dirname, "extension", endPoint),
    filter: (path) => !path.endsWith(".js") || !path.endsWith(".ts"),
  };
}
