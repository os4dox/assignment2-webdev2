function logger(req, res, next) {
  const startedAt = new Date();
  res.on('finish', () => {
    const duration = Date.now() - startedAt.getTime();
    console.log(
      `[${startedAt.toISOString()}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`,
    );
  });
  next();
}

module.exports = logger;
