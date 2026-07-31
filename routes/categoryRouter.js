const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// GET /categories → Return all categories
router.get('/', async (req, res) => {
    try {
        const categories = await Category.find();
        res.status(200).json(categories);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// GET /categories/:id → Return a single category
router.get('/:id', async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json(category);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ message: "Invalid ID format" });
        }
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// POST /categories → Add a new category
router.post('/', async (req, res) => {
    const { name, description } = req.body;
    if (!name) {
        return res.status(400).json({ message: "Category name is required" });
    }

    try {
        const newCategory = new Category({ name, description });
        await newCategory.save();
        res.status(201).json(newCategory);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: "Category name already exists" });
        }
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// PUT /categories/:id → Update a category
router.put('/:id', async (req, res) => {
    const { name, description } = req.body;

    try {
        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id,
            { name, description },
            { new: true, runValidators: true } // Returns the modified document & checks schema rules
        );

        if (!updatedCategory) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.status(200).json(updatedCategory);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ message: "Invalid ID format" });
        }
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// DELETE /categories/:id → Delete a category
router.delete('/:id', async (req, res) => {
    try {
        const deletedCategory = await Category.findByIdAndDelete(req.params.id);
        if (!deletedCategory) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json({ message: "Category deleted successfully", category: deletedCategory });
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ message: "Invalid ID format" });
        }
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

const Product = require('../models/Product'); // Add this import at the top of categoryRouter.js

// GET /categories/:id/products → Fetch all products belonging to ONE specific category
router.get('/:id/products', async (req, res) => {
    try {
        const products = await Product.find({ category: req.params.id });
        res.status(200).json(products);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ message: "Invalid Category ID format" });
        }
        res.status(500).json({ message: "Server error", error: err.message });
    }
});


module.exports = router;
