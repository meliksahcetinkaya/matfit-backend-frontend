require('dotenv').config();
const mongoose = require('mongoose');
const Trainer = require('./models/Trainer');

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB bağlantısı başarılı'))
.catch((err) => console.error('MongoDB bağlantı hatası:', err));

async function updateAllTrainerPhotos() {
    try {
        console.log('Tüm antrenörlerin fotoğrafları güncelleniyor...\n');
        
        // Tüm antrenörleri güncelle
        const updates = [
            {
                name: 'Ahmet Yılmaz',
                photoUrl: '/images/ahmet-yilmaz.jpg'
            },
            {
                name: 'Ayşe Demir',
                photoUrl: '/images/ayse-demir.jpg'
            },
            {
                name: 'Mehmet Kaya',
                photoUrl: '/images/mehmet-kaya.jpg'
            },
            {
                name: 'Zeynep Kaya',
                photoUrl: '/images/zeynep-kaya.jpg'
            },
            {
                name: 'Can Özkan',
                photoUrl: '/images/can-ozkan.jpg'
            }
        ];
        
        for (const update of updates) {
            const updatedTrainer = await Trainer.findOneAndUpdate(
                { name: update.name },
                { photoUrl: update.photoUrl },
                { new: true }
            );
            
            if (updatedTrainer) {
                console.log(`✅ ${update.name} - Fotoğraf güncellendi: ${update.photoUrl}`);
            } else {
                console.log(`❌ ${update.name} - Bulunamadı`);
            }
        }
        
        console.log('\n🎉 Tüm antrenör fotoğrafları güncellendi!');
        console.log('\n📸 Fotoğrafları şu klasöre koyun:');
        console.log('matfit-frontend/public/images/');
        console.log('- ahmet-yilmaz.jpg');
        console.log('- ayse-demir.jpg');
        console.log('- mehmet-kaya.jpg');
        console.log('- zeynep-kaya.jpg');
        console.log('- can-ozkan.jpg');
        
    } catch (error) {
        console.error('❌ Hata:', error);
    } finally {
        mongoose.connection.close();
    }
}

updateAllTrainerPhotos(); 