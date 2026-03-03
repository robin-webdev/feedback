const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const path = require("path");

module.exports = {
  ...defaultConfig,
  output: {
    ...defaultConfig.output,
    clean: false,  // ← stops webpack from wiping the build folder
  },
  resolve: {
    ...defaultConfig.resolve,
    alias: {
      ...defaultConfig.resolve.alias,
      "@": path.resolve(__dirname, "src"),
    },
  },
};