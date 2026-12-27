const { STUDENT } = require('../config');

const ENDPOINTS = [
  'GET /',
  'GET /api/products',
  'GET /api/products/:id',
  'POST /api/products',
  'PUT /api/products/:id',
  'PATCH /api/products/:id',
  'DELETE /api/products/:id',
];

function getInfo(req, res) {
  res.status(200).json({ data: { ...STUDENT, resource: 'products', endpoints: ENDPOINTS } });
}

module.exports = { getInfo };
