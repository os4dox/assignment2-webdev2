const HttpError = require('../utils/HttpError');

function methodNotAllowed(allow) {
  return (req, res) => {
    res.set('Allow', allow);
    throw new HttpError(405, 'Method not allowed');
  };
}

module.exports = methodNotAllowed;
