const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// POST /products → Add a new product linked to a category ID
router.post('/', async (req, res) => {
    const { name, price, description, category } = req.body;

    try {
        const newProduct = new Product({ name, price, description, category });
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ message: "Invalid Category ID format" });
        }
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// GET /products → Return all products (and automatically fill in their Category details!)
router.get('/', async (req, res) => {
    try {
        // .populate joins the collections together, matching the category field with the Category document
        const products = await Product.find().populate('category', 'name description');
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

module.exports = router;
