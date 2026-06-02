const axios = require('axios');

async function testDeleteReservation() {
    try {
        console.log('Reservation silme test ediliyor...');
        
        const reservationId = '687994c40f6812b9682510b6'; // Test reservation ID
        
        console.log('Silinecek reservation ID:', reservationId);
        
        const response = await axios.delete(`http://localhost:5000/api/reservations/${reservationId}`);
        
        console.log('Başarılı response:', response.data);
        
    } catch (error) {
        console.error('Hata:', error.response?.data || error.message);
        console.error('Status:', error.response?.status);
    }
}

testDeleteReservation(); 