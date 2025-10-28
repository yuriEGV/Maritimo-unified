
/*const express = require('express');
const conectarDB = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();
conectarDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/protected', verifyToken, protectedRouteHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
*/



/*const express = require('express');
const conectarDB = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors');

// Importar verifyToken desde authController
const { verifyToken } = require('./controllers/authController');

dotenv.config();
conectarDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/protected', verifyToken, (req, res) => {
  res.json({ msg: 'Ruta protegida accedida correctamente' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});*/

/*const express = require('express');
const conectarDB = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors');
const { verifyToken } = require('./controllers/authController'); // Importa el middleware de verificación



dotenv.config();
conectarDB();

// Ruta protegida personalizada
app.use('/api/protected', verifyToken, (req, res) => {
  res.json({ msg: 'Ruta protegida accedida correctamente' });
});


const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', require('./routes/authRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
*/

/*const express = require('express');
const conectarDB = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors');
const { verifyToken } = require('./controllers/authController'); // Importa el middleware de verificación

dotenv.config();
conectarDB();

const app = express(); // Inicializa 'app' antes de usarlo

app.use(cors());
app.use(express.json());

// Ruta protegida personalizada
app.use('/api/protected', verifyToken, (req, res) => {
  res.json({ msg: 'Ruta protegida accedida correctamente' });
});

// Rutas
app.use('/api/auth', require('./routes/authRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});*/


/*import express from 'express';
import conectarDB from './config/db.js';
import dotenv from 'dotenv';
import cors from 'cors';
import { verifyToken } from './controllers/authController.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();
conectarDB();

const app = express();

app.use(cors());
app.use(express.json());

// Ruta protegida
app.use('/api/protected', verifyToken, (req, res) => {
  res.json({ msg: 'Ruta protegida accedida correctamente' });
});

// Rutas
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
*/


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./src/config/connectDB');

// Importar rutas
const authRoutes = require('./src/routes/auth');
const studentRoutes = require('./src/routes/students');
const userRoutes = require('./src/routes/users');

const app = express();

// Conectar a MongoDB
connectDB();

// Middlewares de seguridad
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // máximo 100 requests por IP
});
app.use(limiter);

// Middlewares básicos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas principales
app.use('/api/auth', authRoutes);          // Sistema de autenticación avanzado
app.use('/api/students', studentRoutes);   // Gestión de estudiantes
app.use('/api/users', userRoutes);         // Gestión de usuarios

// Ruta base
app.get('/', (req, res) => {
  res.json({ 
    message: 'Maritimo Unified API v2.0 - School Intranet with Advanced Auth',
    endpoints: {
      auth: '/api/auth',
      students: '/api/students',
      users: '/api/users'
    }
  });
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Maritimo Unified Server running on port ${PORT}`);
});
