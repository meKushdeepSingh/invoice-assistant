const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Add support for additional file extensions
config.resolver.assetExts.push(
  // Adds support for `.db` files for SQLite databases
  "db"
);

// Enable Hermes for better performance
config.transformer.hermesCommand = "hermes";

module.exports = config;







