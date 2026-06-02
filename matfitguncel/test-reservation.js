const axios = require('axios');

async function testReservation() {
    try {
        console.log('Reservation endpoint test ediliyor...');
        
        const testData = {
            user: "68794632f7299a8ff4899c3f",
            trainer: "687993bee9c85e62eb5f376f", // Ahmet Yılmaz
            date: "2025-10-18T09:00:00.000Z",
            note: "Test reservation"
        };
        
        console.log('Gönderilen veri:', testData);
        
        const response = await axios.post('http://localhost:5000/api/reservations', testData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Başarılı response:', response.data);
        
    } catch (error) {
        console.error('Hata:', error.response?.data || error.message);
        console.error('Status:', error.response?.status);
    }
}

testReservation(); 