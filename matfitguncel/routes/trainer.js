const express = require('express');
const router = express.Router();
const Trainer = require('../models/Trainer');

// Tüm antrenörleri listele
router.get('/', async (req, res) => {
    try {
        const trainers = await Trainer.find();
        res.json(trainers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Antrenör ekle
router.post('/', async (req, res) => {
    try {
        const { name, expertise, description } = req.body;
        const trainer = new Trainer({ name, expertise, description });
        await trainer.save();
        res.status(201).json(trainer);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router; 