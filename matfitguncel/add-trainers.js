require('dotenv').config();
const mongoose = require('mongoose');
const Trainer = require('./models/Trainer');

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB bağlantısı başarılı'))
.catch((err) => console.error('MongoDB bağlantı hatası:', err));

// Yeni trainer'lar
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
    },
    {
        name: 'Fatma Özkan',
        expertise: 'Yoga ve Pilates',
        description: 'Sertifikalı yoga eğitmeni'
    },
    {
        name: 'Ali Çelik',
        expertise: 'CrossFit',
        description: 'CrossFit Level 2 antrenörü'
    }
];

// Trainer'ları ekle
async function addTrainers() {
    try {
        console.log('Trainer\'lar ekleniyor...');
        const savedTrainers = await Trainer.insertMany(newTrainers);
        console.log('Trainer\'lar başarıyla eklendi:');
        savedTrainers.forEach(trainer => {
            console.log(`- ${trainer.name} (ID: ${trainer._id})`);
        });
        mongoose.connection.close();
    } catch (err) {
        console.error('Hata:', err);
        mongoose.connection.close();
    }
}

addTrainers(); 