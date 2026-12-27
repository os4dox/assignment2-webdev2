const HttpError = require('../utils/HttpError');

function notFound() {
  throw new HttpError(404, 'Route not found');
}

module.exports = notFound;
