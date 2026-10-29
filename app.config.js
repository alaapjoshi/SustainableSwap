const fs = require("fs");
const path = require("path");

module.exports = ({ config }) => {
  const localPath = path.join(__dirname, "config.local.json");
  const services = fs.existsSync(localPath)
    ? JSON.parse(fs.readFileSync(localPath, "utf8"))
    : require("./config.example.json");

  return { ...config, extra: { ...config.extra, services } };
};
