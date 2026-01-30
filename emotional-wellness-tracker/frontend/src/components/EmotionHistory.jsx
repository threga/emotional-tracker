import { useEffect, useState } from 'react';
import '../styles/EmotionHistory.css';

const EmotionHistory = ({ emotions, refreshTrigger }) => {
    const [filteredEmotions, setFilteredEmotions] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        if (filter === 'all') {
            setFilteredEmotions(emotions);
        } else {
            setFilteredEmotions(emotions.filter(em => em.emotion === filter));
        }
    }, [emotions, filter, refreshTrigger]);

    const getEmotionEmoji = (emotion) => {
        const emojiMap = {
            'Happy': '😊',
            'Sad': '😢',
            'Angry': '😠',
            'Calm': '😌',
            'Anxious': '😰',
            'Excited': '🤩'
        };
        return emojiMap[emotion] || '😐';
    };

    const getEmotionColor = (emotion) => {
        const colorMap = {
            'Happy': '#FFD700',
            'Sad': '#4A90E2',
            'Angry': '#E74C3C',
            'Calm': '#95E1D3',
            'Anxious': '#F38181',
            'Excited': '#AA96DA'
        };
        return colorMap[emotion] || '#95A5A6';
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return `Today at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        }
    };

    return (
        <div className="emotion-history-container">
            <div className="history-header">
                <h2>Your Emotional Journey</h2>
                <div className="filter-buttons">
                    <button
                        className={filter === 'all' ? 'active' : ''}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>
                    {['Happy', 'Sad', 'Angry', 'Calm', 'Anxious', 'Excited'].map(em => (
                        <button
                            key={em}
                            className={filter === em ? 'active' : ''}
                            onClick={() => setFilter(em)}
                            title={em}
                        >
                            {getEmotionEmoji(em)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="history-stats">
                <div className="stat-card">
                    <span className="stat-number">{emotions.length}</span>
                    <span className="stat-label">Total Entries</span>
                </div>
                <div className="stat-card">
                    <span className="stat-number">{filteredEmotions.length}</span>
                    <span className="stat-label">Filtered</span>
                </div>
            </div>

            {filteredEmotions.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">📝</div>
                    <p>No emotions recorded yet.</p>
                    <p className="empty-subtitle">Start tracking your emotional wellness above!</p>
                </div>
            ) : (
                <div className="emotion-list">
                    {filteredEmotions.map((emotion) => (
                        <div
                            key={emotion._id}
                            className="emotion-card"
                            style={{
                                '--card-color': getEmotionColor(emotion.emotion)
                            }}
                        >
                            <div className="emotion-card-header">
                                <span className="emotion-card-emoji">
                                    {getEmotionEmoji(emotion.emotion)}
                                </span>
                                <div className="emotion-card-info">
                                    <h3>{emotion.emotion}</h3>
                                    <span className="emotion-card-date">{formatDate(emotion.createdAt)}</span>
                                </div>
                            </div>
                            {emotion.note && (
                                <div className="emotion-card-note">
                                    <p>{emotion.note}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default EmotionHistory;
