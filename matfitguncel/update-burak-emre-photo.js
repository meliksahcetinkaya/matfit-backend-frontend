require('dotenv').config();
const mongoose = require('mongoose');
const Trainer = require('./models/Trainer');

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB bağlantısı başarılı'))
.catch((err) => console.error('MongoDB bağlantı hatası:', err));

async function updatePhotos() {
    try {
        const updates = [
            { name: 'Burak Şahin', photoUrl: '/images/burak-sahin.jpg' },
            { name: 'Emre Yıldız', photoUrl: '/images/emre-yildiz.jpg' }
        ];
        for (const update of updates) {
            const updated = await Trainer.findOneAndUpdate(
                { name: update.name },
                { photoUrl: update.photoUrl },
                { new: true }
            );
            if (updated) {
                console.log(`✅ ${update.name} fotoğrafı güncellendi!`);
            } else {
                console.log(`❌ ${update.name} bulunamadı!`);
            }
        }
    } catch (err) {
        console.error('Hata:', err);
    } finally {
        mongoose.connection.close();
    }
}

updatePhotos(); 