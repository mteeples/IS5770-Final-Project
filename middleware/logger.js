const Log = require("../schemas/Log");

const requestLogger = async (req, res, next) => {
  const log = new Log({
    method: req.method,
    query: req.query,
    body: req.body,
    requestURL: req.originalUrl,
    ipAddress: req.ip,
  });

  await log.save();

  next();
};

module.exports = { requestLogger };
