const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const infoRoutes = require('./routes/info.routes');
const productRoutes = require('./routes/products.routes');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json({ limit: '1mb' }));

app.use('/', infoRoutes);
app.use('/api/products', productRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
