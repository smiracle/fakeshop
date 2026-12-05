const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");
require("dotenv").config();

const app = express();
app.use(express.json());

if (!process.env.DB) {
  console.error("The DB environment variable is not defined.");
  process.exit(1);
}

mongoose.set("strictQuery", true);

// "mongodb://127.0.0.1/stevens-fake-shop-db"
mongoose
  .connect(process.env.DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  });

const Product = mongoose.model(
  "products",
  new mongoose.Schema({
    _id: { type: String, default: shortid.generate },
    title: String,
    description: String,
    image: String,
    price: Number,
    category: String,
  })
);

app.get("/api/products", async (req, res) => {
  const products = await Product.find({});
  res.send(products);
});

app.post("/api/products", async (req, res) => {
  const newProduct = new Product(req.body);
  const savedProduct = await newProduct.save();
  res.send(savedProduct);
});

app.delete("/api/products/:id", async (req, res) => {
  const deletedProduct = await Product.findByIdAndDelete(req.params.id);
  res.send(deletedProduct);
});

const Order = mongoose.model(
  "order",
  new mongoose.Schema(
    {
      _id: {
        type: String,
        default: shortid.generate,
      },
      email: String,
      name: String,
      address: String,
      total: Number,
      cartItems: [
        {
          _id: String,
          title: String,
          price: Number,
          count: Number,
        },
      ],
    },
    {
      timestamps: true,
    }
  )
);

app.post("/api/orders", async (req, res) => {
  if (!req.body.name || !req.body.email || !req.body.address || !req.body.total || !req.body.cartItems) {
    return res.send({ message: "Data is required." });
  }
  const order = await Order(req.body).save();
  res.send(order);
});

app.get("/api/orders", async (req, res) => {
  const orders = await Order.find({});
  res.send(orders);
});

app.delete("/api/orders/:id", async (req, res) => {
  const order = await Order.findByIdAndDelete(req.params.id);
  res.send(order);
});

const buildPath = path.join(__dirname, "build");
const indexPath = path.join(buildPath, "index.html");
const fs = require("fs");

if (!fs.existsSync(indexPath)) {
  console.error(
    `Missing ${indexPath}. Set Render Build Command to: npm install && npm run build`
  );
  process.exit(1);
}

app.use(express.static(buildPath));
app.get("*", (req, res) => {
  res.sendFile(indexPath);
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`serve on port ${port}`));
