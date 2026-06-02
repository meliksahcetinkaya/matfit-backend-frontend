require('dotenv').config();
const mongoose = require('mongoose');
const Reservation = require('./models/Reservation');

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB bağlantısı başarılı'))
.catch((err) => console.error('MongoDB bağlantı hatası:', err));

async function clearAndCreateReservations() {
    try {
        console.log('Eski reservation\'lar siliniyor...');
        
        // Tüm reservation'ları sil
        await Reservation.deleteMany({});
        console.log('Eski reservation\'lar silindi');
        
        // Yeni reservation'lar oluştur
        const newReservations = [
            {
                user: '68794632f7299a8ff4899c3f',
                trainer: '687993bee9c85e62eb5f376f', // Ahmet Yılmaz
                date: new Date('2025-10-18T09:00:00.000Z'),
                note: 'Test reservation 1'
            },
            {
                user: '68794632f7299a8ff4899c3f',
                trainer: '687993bee9c85e62eb5f3770', // Ayşe Demir
                date: new Date('2025-10-19T14:00:00.000Z'),
                note: 'Test reservation 2'
            },
            {
                user: '68794632f7299a8ff4899c3f',
                trainer: '687993bee9c85e62eb5f3771', // Mehmet Kaya
                date: new Date('2025-10-20T11:00:00.000Z'),
                note: 'Test reservation 3'
            }
        ];
        
        console.log('Yeni reservation\'lar oluşturuluyor...');
        const savedReservations = await Reservation.insertMany(newReservations);
        
        console.log('Yeni reservation\'lar oluşturuldu:');
        savedReservations.forEach(reservation => {
            console.log(`- ID: ${reservation._id}, Trainer: ${reservation.trainer}`);
        });
        
        mongoose.connection.close();
        
    } catch (err) {
        console.error('Hata:', err);
        mongoose.connection.close();
    }
}

clearAndCreateReservations(); 