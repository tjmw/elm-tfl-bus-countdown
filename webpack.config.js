const path = require("path");
const webpack = require("webpack");
const CopyWebpackPlugin = require("copy-webpack-plugin");
require("dotenv").config();

module.exports = (env, argv) => ({
  context: path.resolve(__dirname, "src"),
  entry: {
    app: ["./index.js"],
  },
  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        loader: "babel-loader",
      },
      {
        test: /\.html$/,
        type: "asset/resource",
        generator: { filename: "[name][ext]" },
      },
      {
        test: /\.elm$/,
        exclude: [/elm-stuff/, /node_modules/],
        loader: "elm-webpack-loader",
        // Main.elm uses Debug, which --optimize rejects
        options: { optimize: false },
      },
    ],

    noParse: /\.elm$/,
  },
  plugins: [
    new webpack.ProvidePlugin({
      $: "jquery",
      jQuery: "jquery",
      "window.$": "jquery",
      "window.jQuery": "jquery",
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: "css/main.css", to: "css/main.css" },
        { from: "css/pure-min.css", to: "css/pure-min.css" },
      ],
    }),
    new webpack.EnvironmentPlugin(["TFL_APP_ID", "TFL_APP_KEY"]),
  ],
  devServer: {
    static: false,
  },
  mode: argv.mode || "production",
});
