const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Reservation = require('../models/Reservation');

// Tüm rezervasyonları listele
router.get('/', async (req, res) => {
    try {
        const reservations = await Reservation.find()
            .populate('user', 'name')
            .populate('trainer', 'name');
        res.json(reservations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Kullanıcıya ait rezervasyonları listele
router.get('/user/:userId', async (req, res) => {
    try {
        const reservations = await Reservation.find({ user: req.params.userId })
            .populate('trainer', 'name expertise');
        res.json(reservations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Trainer'a ait rezervasyonları listele
router.get('/trainer/:trainerId', async (req, res) => {
    try {
        const reservations = await Reservation.find({ trainer: req.params.trainerId })
            .populate('user', 'name');
        res.json(reservations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Rezervasyon oluştur - YENİ YAKLAŞIM
router.post('/', async (req, res) => {
    try {
        console.log('=== REZERVASYON OLUŞTURMA BAŞLADI ===');
        console.log('Gelen veri:', req.body);
        
        const { user, trainer, date, note } = req.body;
        
        // Veri kontrolü
        if (!user || !trainer || !date) {
            return res.status(400).json({ 
                error: 'Eksik veri: user, trainer ve date gerekli' 
            });
        }
        
        // ObjectId kontrolü
        if (!mongoose.Types.ObjectId.isValid(user)) {
            return res.status(400).json({ error: 'Geçersiz user ID formatı' });
        }
        if (!mongoose.Types.ObjectId.isValid(trainer)) {
            return res.status(400).json({ error: 'Geçersiz trainer ID formatı' });
        }
        
        console.log('Veri kontrolü geçti');
        console.log('User ID:', user, 'Tipi:', typeof user);
        console.log('Trainer ID:', trainer, 'Tipi:', typeof trainer);
        console.log('Date:', date, 'Tipi:', typeof date);
        
        // Yeni reservation objesi oluştur
        const reservationData = {
            user: user,
            trainer: trainer,
            date: new Date(date),
            note: note || ''
        };
        
        console.log('Oluşturulacak reservation:', reservationData);
        
        // Reservation oluştur
        const reservation = new Reservation(reservationData);
        console.log('Reservation objesi oluşturuldu:', reservation);
        
        // Kaydet
        const savedReservation = await reservation.save();
        console.log('Rezervasyon kaydedildi:', savedReservation);
        
        res.status(201).json(savedReservation);
        
    } catch (err) {
        console.error('=== REZERVASYON HATASI ===');
        console.error('Hata:', err);
        console.error('Hata mesajı:', err.message);
        console.error('Hata stack:', err.stack);
        
        if (err.name === 'ValidationError') {
            const validationErrors = Object.values(err.errors).map(e => e.message);
            return res.status(400).json({ 
                error: 'Validation hatası', 
                details: validationErrors 
            });
        }
        
        res.status(500).json({ error: err.message });
    }
});

// Rezervasyon güncelle
router.put('/:id', async (req, res) => {
    try {
        const { date, status, note } = req.body;
        const reservation = await Reservation.findByIdAndUpdate(
            req.params.id,
            { date, status, note },
            { new: true }
        );
        if (!reservation) return res.status(404).json({ error: 'Rezervasyon bulunamadı' });
        res.json(reservation);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Rezervasyon sil
router.delete('/:id', async (req, res) => {
    try {
        const reservation = await Reservation.findByIdAndDelete(req.params.id);
        if (!reservation) return res.status(404).json({ error: 'Rezervasyon bulunamadı' });
        res.json({ message: 'Rezervasyon silindi' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router; 