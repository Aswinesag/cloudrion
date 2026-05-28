const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "../logs/server.log");

const logger = (message) => {
  const log = `${new Date().toISOString()} - ${message}\n`;

  fs.appendFile(logFile, log, (err) => {
    if (err) console.error("Log write failed");
  });
};

module.exports = logger;