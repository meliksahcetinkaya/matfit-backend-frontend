const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Product = require('../models/Product');

// Bir ürünün yorumlarını listele
router.get('/product/:productId', async (req, res) => {
    try {
        const reviews = await Review.find({ product: req.params.productId }).populate('user', 'name');
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Yorum ekle
router.post('/', async (req, res) => {
    try {
        const { user, product, comment, rating } = req.body;
        const review = new Review({ user, product, comment, rating });
        await review.save();
        // Ürünün ortalama puanını güncelle
        const reviews = await Review.find({ product });
        const avg = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
        await Product.findByIdAndUpdate(product, { averageRating: avg });
        res.status(201).json(review);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Yorum sil
router.delete('/:id', async (req, res) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);
        if (!review) return res.status(404).json({ error: 'Yorum bulunamadı' });
        // Ürünün ortalama puanını güncelle
        const reviews = await Review.find({ product: review.product });
        const avg = reviews.length > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length : 0;
        await Product.findByIdAndUpdate(review.product, { averageRating: avg });
        res.json({ message: 'Yorum silindi' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Yorum güncelle (isteğe bağlı)
router.put('/:id', async (req, res) => {
    try {
        const { comment, rating } = req.body;
        const review = await Review.findByIdAndUpdate(
            req.params.id,
            { comment, rating },
            { new: true }
        );
        if (!review) return res.status(404).json({ error: 'Yorum bulunamadı' });
        // Ürünün ortalama puanını güncelle
        const reviews = await Review.find({ product: review.product });
        const avg = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
        await Product.findByIdAndUpdate(review.product, { averageRating: avg });
        res.json(review);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router; 