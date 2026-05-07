const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = (env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    entry: "./src/ts/index.ts",

    output: {
      filename: "js/[name].js",
      path: path.resolve(__dirname, "dist"),
      assetModuleFilename: "assets/[name].[hash][ext]",
      clean: true,
    },

    resolve: {
      extensions: [".ts", ".js"],
      alias: {
        "@": path.resolve(__dirname, "src"),
        "@styles": path.resolve(__dirname, "src/styles"),
        "@ts": path.resolve(__dirname, "src/ts"),
        "@assets": path.resolve(__dirname, "src/assets"),
      },
    },

    module: {
      rules: [
        // TypeScript
        {
          test: /\.ts$/,
          use: "ts-loader",
          exclude: /node_modules/,
        },
        // SCSS/CSS
        {
          test: /\.s[ac]ss$/i,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : "style-loader",
            {
              loader: "css-loader",
              options: { sourceMap: !isProduction },
            },
            {
              loader: "sass-loader",
              options: {
                implementation: require("sass"),
                api: "modern-compiler",
                sourceMap: !isProduction,
              },
            },
          ],
        },
        // Images
        {
          test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
          type: "asset/resource",
        },
        // Fonts
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: "asset/resource",
          generator: { filename: "fonts/[name][ext]" },
        },
      ],
    },

    plugins: [
      new CleanWebpackPlugin(),
      new CopyWebpackPlugin({
        patterns: [
          { from: path.resolve(__dirname, "src/assets/"), to: "assets" },
        ],
      }),

      new HtmlWebpackPlugin({
        template: "./src/index.html",
        filename: "index.html",
        minify: isProduction
          ? { collapseWhitespace: true, removeComments: true }
          : false,
      }),

      ...(isProduction
        ? [
            new MiniCssExtractPlugin({
              filename: isProduction ? "css/style.min.css" : "css/[name].css",
            }),
          ]
        : []),
    ],

    devServer: {
      static: { directory: path.join(__dirname, "dist") },
      compress: true,
      port: 3000,
      hot: true,
      open: true,
      historyApiFallback: true,
    },

    devtool: isProduction ? "source-map" : "eval-source-map",

    optimization: {
      splitChunks: {
        chunks: "all",
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: "vendors",
            chunks: "all",
          },
        },
      },
    },

    performance: {
      hints: isProduction ? "warning" : false,
      maxEntrypointSize: 512000,
      maxAssetSize: 512000,
    },
  };
};
