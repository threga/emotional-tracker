import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import emotionRoutes from './routes/emotionRoutes.js';
import authRoutes from './routes/authRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/emotionalTracker';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/emotions', emotionRoutes);

// Health check route
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Connect to MongoDB
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Connected Successfully');
        console.log(`📊 Database: emotionalTracker`);
        console.log(`🔗 Connection: ${MONGO_URI}`);

        // Start server only after successful DB connection
        const server = app.listen(PORT, '0.0.0.0', () => {
            console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
            console.log(`📡 API endpoints:`);
            console.log(`   - POST http://127.0.0.1:${PORT}/api/emotions`);
            console.log(`   - GET  http://127.0.0.1:${PORT}/api/emotions`);
        });

        server.on('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                console.error(`❌ Error: Port ${PORT} is already in use.`);
            } else {
                console.error('❌ Server Error:', error);
            }
            process.exit(1);
        });
    })
    .catch((error) => {
        console.error('❌ MongoDB Connection Error:', error.message);
        console.error('\n⚠️  Make sure MongoDB Compass is running!');
        console.error('   Start MongoDB from MongoDB Compass or run: mongod');
        process.exit(1);
    });

// Handle MongoDB connection errors after initial connection
mongoose.connection.on('error', (err) => {
    console.error('❌ MongoDB Error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.warn('⚠️  MongoDB Disconnected');
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
    process.exit(1);
});

// Handle unhandled rejections
process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});

// Graceful shutdown
const shutdown = async (signal) => {
    console.log(`\nReceived ${signal}. Shutting down gracefully...`);
    try {
        await mongoose.connection.close();
        console.log('✅ MongoDB connection closed.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Error during shutdown:', err);
        process.exit(1);
    }
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

