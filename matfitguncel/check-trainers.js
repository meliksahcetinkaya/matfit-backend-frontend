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

async function checkTrainers() {
    try {
        console.log('Mevcut antrenörler ve ID\'leri:\n');
        const trainers = await Trainer.find();
        trainers.forEach((trainer, index) => {
            console.log(`${index + 1}. ${trainer.name} - ${trainer._id}`);
        });
    } catch (error) {
        console.error('❌ Hata:', error);
    } finally {
        mongoose.connection.close();
    }
}

checkTrainers(); 