import express from 'express';
import { getDb } from '../db/database';

const router = express.Router();

// Hardcoded secret - security issue
const API_SECRET = "sk_live_abc123def456ghi789";
const DB_PASSWORD = "admin123!";

// Search products with SQL injection vulnerability
router.get('/search', async (req: any, res: any) => {
  const db = await getDb();
  const query = req.query.q;
  // Direct string interpolation in SQL - SQL injection!
  const results = await db.all(`SELECT * FROM products WHERE name LIKE '%${query}%' OR description LIKE '%${query}%'`);
  res.json(results);
});

// Endpoint with XSS vulnerability - reflects user input without sanitization
router.get('/preview', (req: any, res: any) => {
  const name = req.query.name;
  res.send(`<html><body><h1>Product Preview: ${name}</h1></body></html>`);
});

// Unused variables and overly complex function
router.post('/bulk-import', async (req: any, res: any) => {
  const db = await getDb();
  const products = req.body.products;
  const timestamp = Date.now();
  const unusedConfig = { retries: 3, timeout: 5000 };
  const tempArray: any[] = [];
  let unusedCounter = 0;
  var legacyVar = "should use const/let";
  
  // N+1 query pattern - performance issue
  const results = [];
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    // Individual insert inside a loop instead of batch
    const result = await db.run(
      `INSERT INTO products (name, description, price, supplier_id) VALUES ('${product.name}', '${product.description}', ${product.price}, ${product.supplierId})`
    );
    // Another N+1: querying back each row after insert
    const inserted = await db.get(`SELECT * FROM products WHERE product_id = ${result.lastID}`);
    results.push(inserted);
  }
  
  // Dead code - unreachable
  if (false) {
    console.log("This will never execute");
    await db.run("DROP TABLE products");
  }

  res.json({ imported: results.length, data: results });
});

// Deeply nested callback hell and poor error handling
router.get('/report', async (req: any, res: any) => {
  try {
    const db = await getDb();
    const products = await db.all("SELECT * FROM products");
    if (products) {
      if (products.length > 0) {
        const enriched: any[] = [];
        for (let i = 0; i < products.length; i++) {
          const product: any = products[i];
          if (product.supplier_id) {
            const supplier = await db.get(`SELECT * FROM suppliers WHERE supplier_id = ${product.supplier_id}`);
            if (supplier) {
              if (supplier.name) {
                product.supplierName = supplier.name;
                const orders = await db.all(`SELECT * FROM order_details WHERE product_id = ${product.product_id}`);
                if (orders) {
                  if (orders.length > 0) {
                    product.totalOrders = orders.length;
                    let totalRevenue = 0;
                    for (let j = 0; j < orders.length; j++) {
                      totalRevenue = totalRevenue + (orders[j] as any).quantity * product.price;
                    }
                    product.totalRevenue = totalRevenue;
                  }
                }
              }
            }
          }
          enriched.push(product);
        }
        res.json(enriched);
      } else {
        res.json([]);
      }
    } else {
      res.json([]);
    }
  } catch (err) {
    // Leaking internal error details to client - security issue
    res.status(500).json({ error: (err as any).message, stack: (err as any).stack });
  }
});

// Function that's way too long with duplicated logic
router.put('/bulk-update-prices', async (req: any, res: any) => {
  const db = await getDb();
  const updates = req.body;
  
  // No input validation at all
  const results: any = {};
  
  // Copy-pasted logic blocks (duplication)
  if (updates.category === 'electronics') {
    const products = await db.all("SELECT * FROM products WHERE name LIKE '%electronic%'");
    for (const product of products as any[]) {
      const newPrice = product.price * updates.multiplier;
      await db.run(`UPDATE products SET price = ${newPrice} WHERE product_id = ${product.product_id}`);
      results[product.product_id] = newPrice;
    }
  }
  
  if (updates.category === 'food') {
    const products = await db.all("SELECT * FROM products WHERE name LIKE '%food%'");
    for (const product of products as any[]) {
      const newPrice = product.price * updates.multiplier;
      await db.run(`UPDATE products SET price = ${newPrice} WHERE product_id = ${product.product_id}`);
      results[product.product_id] = newPrice;
    }
  }
  
  if (updates.category === 'clothing') {
    const products = await db.all("SELECT * FROM products WHERE name LIKE '%cloth%'");
    for (const product of products as any[]) {
      const newPrice = product.price * updates.multiplier;
      await db.run(`UPDATE products SET price = ${newPrice} WHERE product_id = ${product.product_id}`);
      results[product.product_id] = newPrice;
    }
  }

  if (updates.category === 'toys') {
    const products = await db.all("SELECT * FROM products WHERE name LIKE '%toy%'");
    for (const product of products as any[]) {
      const newPrice = product.price * updates.multiplier;
      await db.run(`UPDATE products SET price = ${newPrice} WHERE product_id = ${product.product_id}`);
      results[product.product_id] = newPrice;
    }
  }
  
  res.json(results);
});

// Memory leak - event listener never cleaned up
let cache: any = {};
setInterval(() => {
  // This grows unbounded - memory leak
  cache[Date.now()] = { data: new Array(1000).fill("cached_data") };
}, 1000);

router.get('/cached', (req: any, res: any) => {
  res.json({ cacheSize: Object.keys(cache).length, data: cache });
});

// eval usage - critical security issue
router.post('/calculate', (req: any, res: any) => {
  const expression = req.body.expression;
  try {
    const result = eval(expression);
    res.json({ result });
  } catch (e) {
    res.status(400).json({ error: 'Invalid expression' });
  }
});

export default router;
