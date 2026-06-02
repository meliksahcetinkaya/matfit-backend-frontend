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

// Tutulacak 5 antrenör (en iyi olanlar)
const keepTrainers = [
  {
    name: 'Ahmet Yılmaz',
    expertise: 'Güç Antrenmanı & Vücut Geliştirme',
    description: '10 yıllık deneyimli güç antrenörü. Uluslararası sertifikalı fitness eğitmeni. Müşterilerinin güvenli ve etkili şekilde hedeflerine ulaşmasını sağlar.'
  },
  {
    name: 'Ayşe Demir',
    expertise: 'Kardiyo & Zayıflama Uzmanı',
    description: 'Uzman kardiyo antrenörü ve beslenme danışmanı. Kişiselleştirilmiş antrenman programları ile hızlı ve kalıcı sonuçlar elde eder.'
  },
  {
    name: 'Mehmet Kaya',
    expertise: 'Fonksiyonel Fitness & CrossFit',
    description: 'Fonksiyonel fitness uzmanı ve CrossFit eğitmeni. Günlük yaşam aktivitelerini kolaylaştıran, güç ve esneklik odaklı antrenmanlar.'
  },
  {
    name: 'Zeynep Kaya',
    expertise: 'Yoga & Pilates Uzmanı',
    description: 'Uluslararası yoga ve pilates sertifikalı eğitmen. Zihin-beden dengesi ve esneklik odaklı antrenmanlar ile iç huzurunuzu keşfedin.'
  },
  {
    name: 'Can Özkan',
    expertise: 'Kickbox & Muay Thai',
    description: 'Profesyonel kickbox antrenörü. Güç, hız ve teknik becerilerinizi geliştirin. Hem fitness hem de savunma sanatları eğitimi.'
  }
];

async function reduceTrainers() {
  try {
    console.log('Antrenör sayısı 5\'e düşürülüyor...');
    
    // Tüm antrenörleri sil
    await Trainer.deleteMany({});
    console.log('✅ Tüm antrenörler silindi');
    
    // 5 antrenörü ekle
    const savedTrainers = await Trainer.insertMany(keepTrainers);
    
    savedTrainers.forEach(trainer => {
      console.log(`✅ ${trainer.name}: ${trainer.expertise}`);
    });
    
    console.log('\n🎉 Antrenör sayısı 5\'e düşürüldü!');
    console.log(`📊 Toplam ${savedTrainers.length} antrenör var`);
    
  } catch (error) {
    console.error('❌ Hata:', error);
  } finally {
    mongoose.connection.close();
  }
}

reduceTrainers(); 