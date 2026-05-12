// src/server.js
import express from 'express';
import dotenv from 'dotenv';
import { initializeDB } from './config/db.js';
import studentRoute from './presentation/routes/studentRoute.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', studentRoute);

const startServer = async () => {
    await initializeDB();
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
};

startServer();
