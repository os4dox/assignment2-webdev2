const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const { DATA_FILE } = require('../config');

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

const RULES = {
  name: {
    required: true,
    isValid: isNonEmptyString,
    message: 'name must be a non-empty string',
  },
  category: {
    required: true,
    isValid: isNonEmptyString,
    message: 'category must be a non-empty string',
  },
  price: {
    required: true,
    isValid: (value) => Number.isFinite(value) && value >= 0,
    message: 'price must be a number, 0 or greater',
  },
  inStock: {
    required: false,
    isValid: (value) => typeof value === 'boolean',
    message: 'inStock must be a boolean',
  },
};

function validateProduct(body, { partial = false } = {}) {
  const values = {};
  const errors = [];
  for (const [field, rule] of Object.entries(RULES)) {
    if (!Object.hasOwn(body, field)) {
      if (rule.required && !partial) errors.push(`${field} is required`);
    } else if (rule.isValid(body[field])) {
      values[field] = body[field];
    } else {
      errors.push(rule.message);
    }
  }
  return { values, errors };
}

// File operations run one at a time, so parallel requests cannot overwrite each other
let queue = Promise.resolve();

function withLock(task) {
  const result = queue.then(task);
  queue = result.catch(() => {});
  return result;
}

async function writeAll(products) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), 'utf8');
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeAll([]);
    return [];
  }
}

async function findAll({ category } = {}) {
  const products = await withLock(readAll);
  if (category === undefined) return products;
  return products.filter(
    (product) => product.category.toLowerCase() === category.toLowerCase(),
  );
}

async function findById(id) {
  const products = await withLock(readAll);
  return products.find((product) => product.id === id) ?? null;
}

function create(values) {
  return withLock(async () => {
    const products = await readAll();
    const now = new Date().toISOString();
    const product = { id: crypto.randomUUID(), ...values, createdAt: now, updatedAt: now };
    products.push(product);
    await writeAll(products);
    return product;
  });
}

function update(id, buildProduct) {
  return withLock(async () => {
    const products = await readAll();
    const index = products.findIndex((product) => product.id === id);
    if (index === -1) return null;
    const current = products[index];
    products[index] = {
      id,
      ...buildProduct(current),
      createdAt: current.createdAt,
      updatedAt: new Date().toISOString(),
    };
    await writeAll(products);
    return products[index];
  });
}

function replace(id, values) {
  return update(id, () => values);
}

function patch(id, values) {
  return update(id, (current) => ({ ...current, ...values }));
}

function remove(id) {
  return withLock(async () => {
    const products = await readAll();
    const index = products.findIndex((product) => product.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    await writeAll(products);
    return true;
  });
}

module.exports = { validateProduct, findAll, findById, create, replace, patch, remove };
