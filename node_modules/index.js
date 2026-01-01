import express from 'express';

const app = express();
const PORT = 3000;

// In-memory storage (like a fake database)
let products = [
  { id: 1, name: "Laptop", price: 750000, category: "Electronics" },
  { id: 2, name: "Phone", price: 350000, category: "Electronics" },
  { id: 3, name: "Book", price: 5000, category: "Education" }
];

let nextId = 4; // To generate new IDs

// Middleware to parse JSON bodies
app.use(express.json());

// === ROUTES ===

// 1. CREATE - Add new product (POST /products)
app.post('/products', (req, res) => {
  const { name, price, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: "Name, price, and category are required" });
  }

  const newProduct = {
    id: nextId++,
    name,
    price,
    category
  };

  products.push(newProduct);
  res.status(201).json(newProduct); // 201 = Created
});

// 2. READ ALL - Get all products (GET /products)
app.get('/products', (req, res) => {
  res.json(products);
});

// 3. READ ONE - Get product by ID (GET /products/:id)
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

// 4. UPDATE - Update product by ID (PUT /products/:id)
app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { name, price, category } = req.body;

  if (!name && !price && !category) {
    return res.status(400).json({ error: "At least one field to update is required" });
  }

  // Update only provided fields
  if (name) products[productIndex].name = name;
  if (price) products[productIndex].price = price;
  if (category) products[productIndex].category = category;

  res.json(products[productIndex]);
});

// 5. DELETE - Delete product by ID (DELETE /products/:id)
app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  products.splice(productIndex, 1);
  res.status(204).send(); // 204 = No Content (successful delete)
});

// Start server
app.listen(PORT, () => {
  console.log(`Product CRUD API running on http://localhost:${PORT}`);
});