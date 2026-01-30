# 🧘 Emotional Wellness Tracker

A full-stack web application to track, analyze, and understand your emotional wellness journey. Built with React, Node.js, Express, and MongoDB.

![Emotional Wellness Tracker](https://img.shields.io/badge/Status-Complete-success)
![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Local-green)
![React](https://img.shields.io/badge/Frontend-React-blue)
![Node.js](https://img.shields.io/badge/Backend-Node.js-brightgreen)

## ✨ Features

- **Emotion Tracking**: Log your emotions with optional notes
- **Beautiful UI**: Modern, gradient-based design with smooth animations
- **Analytics Dashboard**: Visualize your emotional trends with Chart.js
- **Weekly Insights**: Track your emotional patterns over the last 7 days
- **Emotion Distribution**: See which emotions you experience most
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Local MongoDB**: No cloud dependencies, all data stored locally

## 📋 Prerequisites

Before running this application, ensure you have:

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB Compass** - [Download here](https://www.mongodb.com/products/compass)
3. **npm** (comes with Node.js)

## 🚀 Installation & Setup

### Step 1: Start MongoDB

1. **Open MongoDB Compass**
2. **Connect** using the default connection string: `mongodb://127.0.0.1:27017`
3. Keep MongoDB Compass running in the background

> **Important**: The application uses LOCAL MongoDB, not MongoDB Atlas. Make sure MongoDB is running on `127.0.0.1:27017`

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:
- express
- mongoose
- cors
- dotenv

### Step 3: Install Frontend Dependencies

```bash
cd frontend
npm install
```

This will install:
- react
- vite
- axios
- chart.js
- react-chartjs-2

## ▶️ Running the Application

You need to run **both** the backend and frontend servers.

### Terminal 1: Start Backend Server

```bash
cd backend
npm start
```

You should see:
```
✅ MongoDB Connected Successfully
📊 Database: emotionalTracker
🔗 Connection: mongodb://127.0.0.1:27017/emotionalTracker
🚀 Server running on http://localhost:5000
```

### Terminal 2: Start Frontend Server

```bash
cd frontend
npm run dev
```

You should see:
```
VITE v7.x.x ready in XXX ms

➜  Local:   http://localhost:5173/
```

### Step 4: Open the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 🎯 How to Use

1. **Select Your Emotion**: Click on one of the emotion buttons (Happy, Sad, Angry, Calm, Anxious, Excited)
2. **Add a Note** (Optional): Share what's on your mind
3. **Save**: Click "Save Emotion" to log your entry
4. **View History**: Scroll down to see all your past emotions
5. **Filter**: Use the filter buttons to view specific emotion types
6. **Analytics**: Check the charts to see your emotional trends

## 📁 Project Structure

```
emotional-wellness-tracker/
├── backend/
│   ├── models/
│   │   └── Emotion.js          # Mongoose schema
│   ├── routes/
│   │   └── emotionRoutes.js    # API routes
│   ├── .env                     # Environment variables
│   ├── server.js                # Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmotionForm.jsx       # Emotion input form
│   │   │   ├── EmotionHistory.jsx    # Emotion list
│   │   │   └── EmotionAnalytics.jsx  # Charts & analytics
│   │   ├── services/
│   │   │   └── api.js                # API service
│   │   ├── styles/
│   │   │   ├── EmotionForm.css
│   │   │   ├── EmotionHistory.css
│   │   │   └── EmotionAnalytics.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## 🔧 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Emotions
```http
GET /api/emotions
```
**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

#### 2. Save New Emotion
```http
POST /api/emotions
```
**Request Body:**
```json
{
  "emotion": "Happy",
  "note": "Had a great day!"
}
```
**Response:**
```json
{
  "success": true,
  "message": "Emotion saved successfully",
  "data": {...}
}
```

#### 3. Health Check
```http
GET /api/health
```

## 🛠️ Troubleshooting

### Backend won't start

**Error**: `MongoDB Connection Error`

**Solution**:
1. Make sure MongoDB Compass is open and connected
2. Verify MongoDB is running on `127.0.0.1:27017`
3. Check that no other service is using port 27017
4. Try restarting MongoDB Compass

### Frontend can't connect to backend

**Error**: `Failed to connect to server`

**Solution**:
1. Verify backend is running on `http://localhost:5000`
2. Check backend terminal for errors
3. Ensure CORS is properly configured
4. Try refreshing the frontend page

### Port already in use

**Backend (Port 5000)**:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Frontend (Port 5173)**:
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### MongoDB not connecting

**Checklist**:
- [ ] MongoDB Compass is open
- [ ] Connection string is `mongodb://127.0.0.1:27017/emotionalTracker`
- [ ] No firewall blocking port 27017
- [ ] MongoDB service is running

## 🎨 Customization

### Change Port Numbers

**Backend** (`.env`):
```env
PORT=5000
```

**Frontend** (`vite.config.js`):
```javascript
export default defineConfig({
  server: {
    port: 5173
  }
})
```

### Modify Emotions List

Edit `EmotionForm.jsx` and `Emotion.js` schema:

```javascript
// frontend/src/components/EmotionForm.jsx
const emotions = [
  { value: 'Your Emotion', emoji: '😊', color: '#FFD700' },
  // Add more emotions
];
```

```javascript
// backend/models/Emotion.js
enum: ['Happy', 'Sad', 'Angry', 'Calm', 'Anxious', 'Excited', 'Your Emotion']
```

## 📊 Database Schema

### Emotion Model

```javascript
{
  emotion: {
    type: String,
    required: true,
    enum: ['Happy', 'Sad', 'Angry', 'Calm', 'Anxious', 'Excited']
  },
  note: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

## 🔒 Data Privacy

- **Local Storage**: All data is stored locally on your machine
- **No Cloud**: No data is sent to external servers
- **Privacy First**: Your emotions and notes stay on your computer
- **MongoDB Compass**: View/manage your data anytime

## 🌟 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite |
| Styling | Modern CSS, Gradients, Animations |
| Charts | Chart.js, React-Chartjs-2 |
| Backend | Node.js, Express |
| Database | MongoDB (Local) |
| ODM | Mongoose |
| HTTP Client | Axios |

## 📝 Environment Variables

### Backend (`.env`)

```env
MONGO_URI=mongodb://127.0.0.1:27017/emotionalTracker
PORT=5000
```

## 🚦 Available Scripts

### Backend

```bash
npm start      # Start production server
npm run dev    # Start development server with auto-reload
```

### Frontend

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

## ✅ Testing the Application

1. **Start MongoDB**: Open MongoDB Compass and connect
2. **Start Backend**: `cd backend && npm start`
3. **Start Frontend**: `cd frontend && npm run dev`
4. **Open Browser**: Navigate to `http://localhost:5173`
5. **Log Emotion**: Select an emotion and save
6. **Verify**: Check MongoDB Compass for the new entry in `emotionalTracker` database

## 🎯 Features Checklist

- [x] Local MongoDB connection (no Atlas)
- [x] Mongoose schema with validation
- [x] REST API endpoints
- [x] React frontend with Vite
- [x] Emotion form with 6 emotions
- [x] Optional notes
- [x] Emotion history with filtering
- [x] Chart.js analytics
- [x] Weekly trend visualization
- [x] Emotion distribution chart
- [x] Responsive design
- [x] Beautiful gradient UI
- [x] Smooth animations
- [x] Error handling
- [x] Loading states

## 📧 Support

If you encounter any issues:

1. Check the Troubleshooting section
2. Verify all prerequisites are installed
3. Ensure MongoDB is running locally
4. Check terminal logs for error messages

## 📄 License

This project is open source and available for personal use.

---

**Built with 💚 for Mental Health Awareness**

*Track your emotions • Understand your patterns • Improve your wellbeing*
