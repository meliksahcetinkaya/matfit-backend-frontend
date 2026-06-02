require('dotenv').config();
const mongoose = require('mongoose');

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB bağlantısı başarılı'))
.catch((err) => console.error('MongoDB bağlantı hatası:', err));

const Trainer = require('./models/Trainer');

// Ek antrenörler
const additionalTrainers = [
  {
    name: 'Zeynep Kaya',
    expertise: 'Yoga & Pilates Uzmanı',
    description: 'Uluslararası yoga ve pilates sertifikalı eğitmen. Zihin-beden dengesi ve esneklik odaklı antrenmanlar ile iç huzurunuzu keşfedin.'
  },
  {
    name: 'Can Özkan',
    expertise: 'Kickbox & Muay Thai',
    description: 'Profesyonel kickbox antrenörü. Güç, hız ve teknik becerilerinizi geliştirin. Hem fitness hem de savunma sanatları eğitimi.'
  },
  {
    name: 'Elif Demir',
    expertise: 'Dans & Zumba Fitness',
    description: 'Enerjik dans ve zumba eğitmeni. Eğlenceli antrenmanlarla kalori yakın, ritim duygunuzu geliştirin ve stresinizi atın.'
  },
  {
    name: 'Burak Şahin',
    expertise: 'CrossFit & HIIT',
    description: 'CrossFit Level 2 sertifikalı eğitmen. Yüksek yoğunluklu antrenmanlar ile kısa sürede maksimum sonuç alın.'
  },
  {
    name: 'Selin Arslan',
    expertise: 'Hamilelik & Postpartum Fitness',
    description: 'Hamilelik ve doğum sonrası fitness uzmanı. Güvenli ve etkili antrenmanlarla anne adaylarına özel programlar.'
  },
  {
    name: 'Emre Yıldız',
    expertise: 'Sporcu Beslenmesi & Fitness',
    description: 'Sporcu beslenmesi uzmanı ve fitness antrenörü. Beslenme ve antrenmanı birleştirerek optimal performans elde edin.'
  }
];

async function addMoreTrainers() {
  try {
    console.log('Ek antrenörler ekleniyor...');
    
    // Yeni antrenörleri ekle
    const savedTrainers = await Trainer.insertMany(additionalTrainers);
    
    savedTrainers.forEach(trainer => {
      console.log(`✅ ${trainer.name}: ${trainer.expertise}`);
    });
    
    // Toplam antrenör sayısını kontrol et
    const totalTrainers = await Trainer.countDocuments();
    
    console.log('\n🎉 Ek antrenörler başarıyla eklendi!');
    console.log(`📊 Toplam ${totalTrainers} antrenör var`);
    
  } catch (error) {
    console.error('❌ Hata:', error);
  } finally {
    mongoose.connection.close();
  }
}

addMoreTrainers(); 