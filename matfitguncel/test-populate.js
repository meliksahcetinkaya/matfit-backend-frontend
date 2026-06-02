const axios = require('axios');

async function testPopulate() {
    try {
        console.log('Populate test ediliyor...');
        
        const response = await axios.get('http://localhost:5000/api/reservations/user/68794632f7299a8ff4899c3f');
        
        console.log('Response:', JSON.stringify(response.data, null, 2));
        
        // İlk reservation'ı kontrol et
        if (response.data.length > 0) {
            const firstReservation = response.data[0];
            console.log('\nİlk reservation:');
            console.log('Trainer field:', firstReservation.trainer);
            console.log('Trainer type:', typeof firstReservation.trainer);
            
            if (typeof firstReservation.trainer === 'object') {
                console.log('Trainer name:', firstReservation.trainer.name);
                console.log('Trainer expertise:', firstReservation.trainer.expertise);
            }
        }
        
    } catch (error) {
        console.error('Hata:', error.response?.data || error.message);
    }
}

testPopulate(); 