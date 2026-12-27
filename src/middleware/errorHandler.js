const HttpError = require('../utils/HttpError');

const BODY_ERRORS = {
  'entity.parse.failed': 'Invalid JSON in request body',
  'entity.too.large': 'Request body is too large',
};

function toHttpError(err) {
  if (err instanceof HttpError) return err;
  if (Object.hasOwn(BODY_ERRORS, err.type)) return new HttpError(400, BODY_ERRORS[err.type]);
  // Express throws URIError for a badly encoded path such as /api/products/%zz
  if (err instanceof URIError) return new HttpError(404, 'Route not found');
  return null;
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    next(err);
    return;
  }

  const httpError = toHttpError(err);
  if (httpError) {
    const { status, message, details } = httpError;
    res.status(status).json({ error: { status, message, details } });
    return;
  }

  console.error(`[${req.id}]`, err);
  res.status(500).json({
    error: { status: 500, message: 'Internal server error', requestId: req.id },
  });
}

module.exports = errorHandler;
