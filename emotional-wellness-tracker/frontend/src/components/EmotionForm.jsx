import { useState } from 'react';
import '../styles/EmotionForm.css';

const EmotionForm = ({ onEmotionSaved }) => {
    const [emotion, setEmotion] = useState('');
    const [note, setNote] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const emotions = [
        { value: 'Happy', emoji: '😊', color: '#FFD700' },
        { value: 'Sad', emoji: '😢', color: '#4A90E2' },
        { value: 'Angry', emoji: '😠', color: '#E74C3C' },
        { value: 'Calm', emoji: '😌', color: '#95E1D3' },
        { value: 'Anxious', emoji: '😰', color: '#F38181' },
        { value: 'Excited', emoji: '🤩', color: '#AA96DA' }
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!emotion) {
            setMessage({ type: 'error', text: 'Please select an emotion' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            await onEmotionSaved({ emotion, note });
            setMessage({ type: 'success', text: '✓ Emotion saved successfully!' });
            setEmotion('');
            setNote('');

            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (error) {
            setMessage({
                type: 'error',
                text: '✗ Failed to save emotion. Please try again.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="emotion-form-container">
            <h2 className="form-title">How are you feeling today?</h2>

            <form onSubmit={handleSubmit} className="emotion-form">
                <div className="emotion-selector">
                    {emotions.map((em) => (
                        <button
                            key={em.value}
                            type="button"
                            className={`emotion-button ${emotion === em.value ? 'selected' : ''}`}
                            onClick={() => setEmotion(em.value)}
                            style={{
                                '--emotion-color': em.color
                            }}
                        >
                            <span className="emotion-emoji">{em.emoji}</span>
                            <span className="emotion-label">{em.value}</span>
                        </button>
                    ))}
                </div>

                <div className="form-group">
                    <label htmlFor="note">Add a note (optional)</label>
                    <textarea
                        id="note"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="What's on your mind? Share your thoughts..."
                        rows="4"
                        maxLength="500"
                    />
                    <span className="char-count">{note.length}/500</span>
                </div>

                <button
                    type="submit"
                    className="submit-button"
                    disabled={loading || !emotion}
                >
                    {loading ? (
                        <>
                            <span className="spinner"></span>
                            Saving...
                        </>
                    ) : (
                        <>
                            <span>💾</span>
                            Save Emotion
                        </>
                    )}
                </button>

                {message.text && (
                    <div className={`message ${message.type}`}>
                        {message.text}
                    </div>
                )}
            </form>
        </div>
    );
};

export default EmotionForm;
