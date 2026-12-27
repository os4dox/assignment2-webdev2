const HttpError = require('../utils/HttpError');

const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

function validate(validator, options) {
  return (req, res, next) => {
    if (!isPlainObject(req.body)) {
      throw new HttpError(400, 'Request body must be a JSON object');
    }
    const { values, errors } = validator(req.body, options);
    if (errors.length > 0) throw new HttpError(400, 'Validation failed', errors);
    req.body = values;
    next();
  };
}

module.exports = validate;
