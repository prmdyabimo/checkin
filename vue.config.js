process.env.VUE_APP_VERSION = require("./package.json").version;

module.exports = {
  publicPath: process.env.NODE_ENV === "production" ? "/" : "/",
  outputDir:
    process.env.NODE_ENV === "production"
      ? "dist"
      : `build/${require("./package.json").version}`,
  devServer: {
    disableHostCheck: true,
    port: 8080,
    overlay: {
      warnings: true,
      errors: true
    }
  },
  configureWebpack: {
    resolve: { symlinks: false }
  },
  pwa: {
    name: "Point Checkin",
    workboxPluginMode: "InjectManifest",
    workboxOptions: {
      swSrc: "src/service-worker.js"
    }
  }
};
