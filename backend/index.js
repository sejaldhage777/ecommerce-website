const fs = require("fs");          // ✅ Add this
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

// ===========================
// CREATE UPLOAD FOLDER IF NOT EXISTS
// ===========================
const uploadDir = path.join(__dirname, "upload/images");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("✅ Upload folder created:", uploadDir);
}

// ===========================
// MONGODB CONNECTION
// ===========================
mongoose.set("strictQuery", false);
mongoose
  .connect("mongodb+srv://sejaldhage:Sejal2005@cluster0.d8wvivd.mongodb.net/e-commerce")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Failed:", err.message));

// ===========================
// MULTER SETUP
// ===========================
const storage = multer.diskStorage({
  destination: uploadDir, // use the created folder
  filename: (req, file, cb) => {
    cb(null, `image_${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

// Serve static images
app.use("/images", express.static(uploadDir));

// ===========================
// UPLOAD IMAGE API
// ===========================
app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded" });
  }

  res.json({
    success: true,
    image_url: `http://localhost:${port}/images/${req.file.filename}`,
  });
});

// ===========================
// PRODUCT SCHEMA
// ===========================
const Product = mongoose.model("Product", {
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  new_price: { type: Number, required: true },
  old_price: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  available: { type: Boolean, default: true },
});

// ===========================
// ADD PRODUCT API
// ===========================
app.post("/addproduct", async (req, res) => {
  try {
    const products = await Product.find({});
    const id = products.length > 0 ? products[products.length - 1].id + 1 : 1;

    const product = new Product({
      id,
      name: req.body.name,
      image: req.body.image,
      category: req.body.category,
      new_price: req.body.new_price,
      old_price: req.body.old_price,
    });

    await product.save();
    res.json({ success: true, message: "Product added successfully", product });
  } catch (err) {
    console.error("Add Product Error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ===========================
// GET ALL PRODUCTS
// ===========================
app.get("/allproducts", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ===========================
// START SERVER
// ===========================
app.listen(port, () => console.log(`🚀 Server Running on port ${port}`));
