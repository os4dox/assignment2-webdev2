const productModel = require('../models/products.model');
const HttpError = require('../utils/HttpError');

function assertFound(product) {
  if (!product) throw new HttpError(404, 'Product not found');
}

async function listProducts(req, res) {
  // ?category=a&category=b arrives as an array, so only the first value is used
  const [category] = [req.query.category].flat();
  const products = await productModel.findAll({ category });
  res.status(200).json({ count: products.length, data: products });
}

async function getProduct(req, res) {
  const product = await productModel.findById(req.params.id);
  assertFound(product);
  res.status(200).json({ data: product });
}

async function createProduct(req, res) {
  const product = await productModel.create(req.body);
  res.status(201).set('Location', `/api/products/${product.id}`).json({ data: product });
}

async function replaceProduct(req, res) {
  const product = await productModel.replace(req.params.id, req.body);
  assertFound(product);
  res.status(200).json({ data: product });
}

async function patchProduct(req, res) {
  const product = await productModel.patch(req.params.id, req.body);
  assertFound(product);
  res.status(200).json({ data: product });
}

async function deleteProduct(req, res) {
  const removed = await productModel.remove(req.params.id);
  assertFound(removed);
  res.status(204).end();
}

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  replaceProduct,
  patchProduct,
  deleteProduct,
};
