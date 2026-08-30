// src/app.ts
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';
import './config/db'; // ⬅ triggers connection

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim());

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));
app.use(express.json());

// Mount routes
app.use( authRoutes);


export default app;
