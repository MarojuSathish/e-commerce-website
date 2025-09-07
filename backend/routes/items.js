const express = require("express");
const multer = require("multer");
const cloudinary = require("../utils/cloudinary");
const Item = require("../models/Item");
const auth = require("../middleware/auth");

const router = express.Router();
const upload = multer({ dest: "uploads/" }); // temporary storage


// GET items with filters
router.get("/", async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;
    let filter = {};

    if (category) filter.category = category;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search) {
      filter.name = { $regex: search, $options: "i" }; // case-insensitive search
    }

    const items = await Item.find(filter);
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching items" });
  }
});


// Add item with image upload (Admin only)
router.post("/upload", auth, upload.single("image"), async (req, res) => {
  try {
    let imageUrl = null;

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      imageUrl = result.secure_url;
    }

    const item = new Item({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      imageUrl,
    });

    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding item" });
  }
});

module.exports = router;
