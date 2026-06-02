require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// UTF-8 encoding ayarları
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Content-Type header'ı UTF-8 olarak ayarla
app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  next();
});

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB bağlantısı başarılı'))
.catch((err) => console.error('MongoDB bağlantı hatası:', err));

const productRoutes = require('./routes/product');
app.use('/api/products', productRoutes);

const reviewRoutes = require('./routes/review');
app.use('/api/reviews', reviewRoutes);

const reservationRoutes = require('./routes/reservation');
app.use('/api/reservations', reservationRoutes);

const userRoutes = require('./routes/user');
app.use('/api/users', userRoutes);

const trainerRoutes = require('./routes/trainer');
app.use('/api/trainers', trainerRoutes);

// Basit test endpointi
app.get('/', (req, res) => {
    res.send('Matfit API çalışıyor!');
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Test başarılı' });
});

app.post('/api/test', (req, res) => {
  console.log('Test POST isteği alındı:', req.body);
  res.json({ message: 'POST test başarılı', data: req.body });
});

// Yeni trainer'lar ekle
app.post('/api/add-trainers', async (req, res) => {
  try {
    const Trainer = require('./models/Trainer');
    
    const newTrainers = [
      {
        name: 'Ahmet Yılmaz',
        expertise: 'Güç Antrenmanı',
        description: '10 yıllık deneyimli güç antrenörü'
      },
      {
        name: 'Ayşe Demir',
        expertise: 'Kardiyo ve Zayıflama',
        description: 'Uzman kardiyo antrenörü'
      },
      {
        name: 'Mehmet Kaya',
        expertise: 'Fonksiyonel Antrenman',
        description: 'Fonksiyonel fitness uzmanı'
      }
    ];
    
    const savedTrainers = await Trainer.insertMany(newTrainers);
    res.json({ message: 'Trainer\'lar eklendi', trainers: savedTrainers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor`);
}); 