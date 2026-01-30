import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import EmotionForm from './components/EmotionForm';
import EmotionHistory from './components/EmotionHistory';
import EmotionAnalytics from './components/EmotionAnalytics';
import { emotionAPI } from './services/api';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" replace />;

    return children;
};

function Dashboard() {
    const [emotions, setEmotions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const { user, logout } = useAuth();

    useEffect(() => {
        fetchEmotions();
    }, [refreshTrigger]);

    const fetchEmotions = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await emotionAPI.getAllEmotions();
            setEmotions(response.data);
        } catch (err) {
            console.error('Failed to fetch emotions:', err);
            const detail = err.response
                ? `Server Error (${err.response.status}): ${err.response.data?.message || err.message}`
                : err.request
                    ? 'No response from server. Is the backend running on port 5000?'
                    : err.message;
            setError(`Connection Error: ${detail}`);
        } finally {
            setLoading(false);
        }
    };

    const handleEmotionSaved = async (emotionData) => {
        await emotionAPI.saveEmotion(emotionData);
        setRefreshTrigger(prev => prev + 1);
    };

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-content">
                    <div className="header-icon">🧘</div>
                    <div className="title-area">
                        <h1>Emotional Wellness Tracker</h1>
                        <p className="header-subtitle">Welcome back, {user?.username}!</p>
                    </div>
                    <button className="logout-button" onClick={logout}>Logout</button>
                </div>
            </header>

            <main className="app-main">
                <div className="container">
                    {error && (
                        <div className="error-banner">
                            <span className="error-icon">⚠️</span>
                            <div>
                                <strong>Connection Error</strong>
                                <p>{error}</p>
                                <button onClick={fetchEmotions} className="retry-button">
                                    Retry Connection
                                </button>
                            </div>
                        </div>
                    )}

                    <EmotionForm onEmotionSaved={handleEmotionSaved} />

                    {loading && !error ? (
                        <div className="loading-container">
                            <div className="loader"></div>
                            <p>Loading your emotional journey...</p>
                        </div>
                    ) : (
                        <>
                            <EmotionAnalytics emotions={emotions} />
                            <EmotionHistory
                                emotions={emotions}
                                refreshTrigger={refreshTrigger}
                            />
                        </>
                    )}
                </div>
            </main>

            <footer className="app-footer">
                <p>💚 Take care of your mental health • Track your emotions daily</p>
            </footer>
        </div>
    );
}

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
