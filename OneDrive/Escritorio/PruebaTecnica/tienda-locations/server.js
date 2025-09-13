const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Configuración
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middlewares
app.use(cors());
app.use(express.json());


// Prueba
app.post('/api/test', (req, res) => {
  console.log('Body recibido en /api/test:', req.body);
  res.json({ receivedBody: req.body });
});


// Rutas base 
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Importar rutas de locations
const locationRoutes = require('./routes/locationRoutes');

// Registrar rutas con prefijo /api/locations
app.use('/api/locations', locationRoutes);

// Conexión a MongoDB y arranque del servidor
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ Conectado a MongoDB Atlas');
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error('❌ Error al conectar a MongoDB:', err.message);
});
