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

async function updateAhmetPhoto() {
    try {
        console.log('Ahmet Yılmaz\'ın fotoğrafı güncelleniyor...');
        
        // Ahmet Yılmaz'ı bul ve fotoğrafını güncelle
        const updatedTrainer = await Trainer.findOneAndUpdate(
            { name: 'Ahmet Yılmaz' },
            { 
                photoUrl: '/images/ahmet-yilmaz.jpg'  // Local dosya yolu
            },
            { new: true }
        );
        
        if (updatedTrainer) {
            console.log('✅ Ahmet Yılmaz\'ın fotoğrafı güncellendi!');
            console.log('📸 Yeni fotoğraf URL:', updatedTrainer.photoUrl);
            console.log('👤 Trainer bilgileri:', {
                name: updatedTrainer.name,
                expertise: updatedTrainer.expertise,
                description: updatedTrainer.description
            });
        } else {
            console.log('❌ Ahmet Yılmaz bulunamadı');
        }
        
    } catch (error) {
        console.error('❌ Hata:', error);
    } finally {
        mongoose.connection.close();
    }
}

updateAhmetPhoto(); 