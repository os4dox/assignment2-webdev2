# Assignment 2: Products API with Express

**Full name:** Toleugali Alimger  
**Group:** SE-2534  
**Last digit of student ID:** 4  
**Variant:** 4 (Products)

## Install and run

```bash
npm install
npm start      # run the server
npm run dev    # run with auto-restart on changes
```

The server listens on `PORT`, or 3000 if it is not set. Node.js 22 or newer is required.

## Fields

| Field | Rule | Required |
|---|---|---|
| name | non-empty string | yes |
| category | non-empty string | yes |
| price | number, 0 or greater | yes |
| inStock | boolean | no |

PUT replaces the whole record, so an optional field that is not sent is removed.

## Endpoints

| Method | Path | Description | Success | Errors |
|---|---|---|---|---|
| GET | `/` | API info | 200 | |
| GET | `/api/products` | List, optional `?category=` | 200 | |
| GET | `/api/products/:id` | Get one | 200 | 404 |
| POST | `/api/products` | Create | 201 + `Location` | 400 |
| PUT | `/api/products/:id` | Replace | 200 | 400, 404 |
| PATCH | `/api/products/:id` | Update some fields | 200 | 400, 404 |
| DELETE | `/api/products/:id` | Delete | 204 | 404 |

An unsupported method on a known path returns 405 with an `Allow` header. Any other path returns 404.

## Architecture

Every request first passes through the request ID, logger and `express.json()` middleware. The router matches the method and path, and for POST, PUT and PATCH runs the validation middleware with the rules from the model. The controller reads `req`, calls the model, chooses the status code and sends the JSON response. The model is the only layer that reads and writes `data/products.json`. Unknown paths reach the not-found middleware, and every error ends up in the single error handler.

## What Express replaced

1. The regular-expression route table and method lookup became `express.Router()` and `router.route()`.
2. Reading the request stream chunk by chunk and calling `JSON.parse` became `express.json()`.
3. My `sendJson` helper (`writeHead`, `Content-Type`, `Content-Length`, `end`) became `res.status().json()`.
4. Creating a `URL` object to read the query string and path id became `req.query` and `req.params`.
5. The `try/catch` around the whole server became Express 5 passing thrown errors and rejected promises to the error handler.
## AI usage statement
Claude was used to write this README and the Postman collection.