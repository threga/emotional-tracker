import express from 'express';
import Emotion from '../models/Emotion.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all routes after this middleware
router.use(protect);

// POST /api/emotions - Save a new emotion
router.post('/', async (req, res) => {
    try {
        const { emotion, note } = req.body;

        if (!emotion) {
            return res.status(400).json({
                success: false,
                message: 'Emotion is required'
            });
        }

        const newEmotion = new Emotion({
            emotion,
            note: note || '',
            user: req.user._id // Assign to the logged in user
        });

        await newEmotion.save();

        res.status(201).json({
            success: true,
            message: 'Emotion saved successfully',
            data: newEmotion
        });
    } catch (error) {
        console.error('Error saving emotion:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to save emotion',
            error: error.message
        });
    }
});

// GET /api/emotions - Fetch all emotions for the logged in user
router.get('/', async (req, res) => {
    try {
        const emotions = await Emotion.find({ user: req.user._id }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: emotions.length,
            data: emotions
        });
    } catch (error) {
        console.error('Error fetching emotions:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch emotions',
            error: error.message
        });
    }
});

export default router;
