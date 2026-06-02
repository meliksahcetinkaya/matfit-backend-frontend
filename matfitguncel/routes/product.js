const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Ürünleri listele
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Yeni ürün ekle
router.post('/', async (req, res) => {
    try {
        const { name, description, price } = req.body;
        const product = new Product({ name, description, price });
        await product.save();
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Ürün detay (id ile)
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Ürün bulunamadı' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Ürün güncelle
router.put('/:id', async (req, res) => {
    try {
        const { name, description, price } = req.body;
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { name, description, price },
            { new: true }
        );
        if (!product) return res.status(404).json({ error: 'Ürün bulunamadı' });
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Ürün sil
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ error: 'Ürün bulunamadı' });
        res.json({ message: 'Ürün silindi' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router; 