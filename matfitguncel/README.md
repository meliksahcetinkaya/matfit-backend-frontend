# Matfit Backend Kurulumu

1. Gerekli paketleri yükledikten sonra proje kök dizinine bir `.env` dosyası oluşturun ve aşağıdaki satırları ekleyin:

```
MONGO_URI=mongodb://localhost:27017/matfitdb
PORT=5000
```

- `MONGO_URI` kısmına kendi MongoDB bağlantı adresinizi yazabilirsiniz.
- Sunucuyu başlatmak için:

```
node index.js
```

Sunucu çalıştığında `http://localhost:5000/` adresine giderek test edebilirsiniz. 