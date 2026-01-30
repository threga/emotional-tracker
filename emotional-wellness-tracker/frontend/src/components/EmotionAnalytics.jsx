import { useEffect, useState } from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import '../styles/EmotionAnalytics.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const EmotionAnalytics = ({ emotions }) => {
    const [weeklyData, setWeeklyData] = useState(null);
    const [emotionDistribution, setEmotionDistribution] = useState(null);

    useEffect(() => {
        if (emotions.length === 0) return;

        // Get last 7 days
        const last7Days = Array.from({ length: 7 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (6 - i));
            return date.toISOString().split('T')[0];
        });

        const emotionColors = {
            'Happy': '#FFD700',
            'Sad': '#4A90E2',
            'Angry': '#E74C3C',
            'Calm': '#95E1D3',
            'Anxious': '#F38181',
            'Excited': '#AA96DA'
        };

        // Count emotions per day
        const dailyCounts = last7Days.map(day => {
            return emotions.filter(em => {
                const emDate = new Date(em.createdAt).toISOString().split('T')[0];
                return emDate === day;
            }).length;
        });

        // Weekly trend chart
        setWeeklyData({
            labels: last7Days.map(date => {
                const d = new Date(date);
                return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
            }),
            datasets: [{
                label: 'Emotions Logged',
                data: dailyCounts,
                borderColor: '#AA96DA',
                backgroundColor: 'rgba(170, 150, 218, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: '#AA96DA',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        });

        // Emotion distribution
        const emotionCounts = emotions.reduce((acc, em) => {
            acc[em.emotion] = (acc[em.emotion] || 0) + 1;
            return acc;
        }, {});

        setEmotionDistribution({
            labels: Object.keys(emotionCounts),
            datasets: [{
                data: Object.values(emotionCounts),
                backgroundColor: Object.keys(emotionCounts).map(em => emotionColors[em]),
                borderColor: '#fff',
                borderWidth: 3,
                hoverOffset: 10
            }]
        });

    }, [emotions]);

    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            title: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: { size: 14, weight: 'bold' },
                bodyFont: { size: 13 },
                borderColor: '#AA96DA',
                borderWidth: 1
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1,
                    color: '#666'
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: {
                    color: '#666'
                },
                grid: {
                    display: false
                }
            }
        }
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 15,
                    font: { size: 12 },
                    color: '#333',
                    usePointStyle: true,
                    pointStyle: 'circle'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: { size: 14, weight: 'bold' },
                bodyFont: { size: 13 }
            }
        }
    };

    if (emotions.length === 0) {
        return (
            <div className="analytics-container">
                <div className="analytics-empty">
                    <div className="empty-chart-icon">📊</div>
                    <h3>No Analytics Yet</h3>
                    <p>Start tracking your emotions to see insights and trends!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="analytics-container">
            <h2 className="analytics-title">Emotional Analytics</h2>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>7-Day Trend</h3>
                    <div className="chart-wrapper">
                        {weeklyData && <Line data={weeklyData} options={lineOptions} />}
                    </div>
                </div>

                <div className="chart-card">
                    <h3>Emotion Distribution</h3>
                    <div className="chart-wrapper doughnut">
                        {emotionDistribution && <Doughnut data={emotionDistribution} options={doughnutOptions} />}
                    </div>
                </div>
            </div>

            <div className="insights-grid">
                <div className="insight-card">
                    <span className="insight-icon">🎯</span>
                    <div className="insight-content">
                        <h4>Total Entries</h4>
                        <p className="insight-value">{emotions.length}</p>
                    </div>
                </div>

                <div className="insight-card">
                    <span className="insight-icon">📅</span>
                    <div className="insight-content">
                        <h4>This Week</h4>
                        <p className="insight-value">
                            {emotions.filter(em => {
                                const emDate = new Date(em.createdAt);
                                const weekAgo = new Date();
                                weekAgo.setDate(weekAgo.getDate() - 7);
                                return emDate >= weekAgo;
                            }).length}
                        </p>
                    </div>
                </div>

                <div className="insight-card">
                    <span className="insight-icon">⭐</span>
                    <div className="insight-content">
                        <h4>Most Frequent</h4>
                        <p className="insight-value">
                            {emotions.length > 0
                                ? Object.entries(
                                    emotions.reduce((acc, em) => {
                                        acc[em.emotion] = (acc[em.emotion] || 0) + 1;
                                        return acc;
                                    }, {})
                                ).sort((a, b) => b[1] - a[1])[0][0]
                                : 'N/A'
                            }
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmotionAnalytics;
