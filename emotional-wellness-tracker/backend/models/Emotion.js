import mongoose from 'mongoose';

const emotionSchema = new mongoose.Schema({
  emotion: {
    type: String,
    required: [true, 'Emotion is required'],
    enum: ['Happy', 'Sad', 'Angry', 'Calm', 'Anxious', 'Excited']
  },
  note: {
    type: String,
    default: ''
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Emotion must belong to a user']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Emotion = mongoose.model('Emotion', emotionSchema);

export default Emotion;
