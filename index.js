import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('BachStage Multi-Tenant API is running. Datos aislados protegidos.');
});

const PORT = process.env.PORT || 5000;

// FIXME: Descomentar e incluir proceso de DB aquí  cuando la MONGO_URI esté configurada en el .env:
// mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bachstage', {})
//   .then(() => {
//     console.log('Connected to Multi-Tenant MongoDB');
//     app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//   })
//   .catch((err) => console.log('MongoDB connection error:', err));

// Fallback preventivo sin base de datos
app.listen(PORT, () => console.log(`Server running on port ${PORT} (Database connection disabled until requested)`));
