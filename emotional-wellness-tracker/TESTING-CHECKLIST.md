# 🧪 Testing Checklist for Emotional Wellness Tracker

## Pre-Flight Checklist

### ✅ Prerequisites
- [ ] Node.js installed (v16+)
- [ ] MongoDB Compass installed
- [ ] All dependencies installed (`npm install` in both folders)

---

## 🚀 Startup Sequence

### Step 1: MongoDB
- [ ] MongoDB Compass is open
- [ ] Connected to: `mongodb://127.0.0.1:27017`
- [ ] No connection errors

### Step 2: Backend Server
- [ ] Navigate to: `emotional-wellness-tracker/backend`
- [ ] Run: `npm start`
- [ ] See: "✅ MongoDB Connected Successfully"
- [ ] See: "🚀 Server running on http://localhost:5000"
- [ ] No error messages

### Step 3: Frontend Server
- [ ] Navigate to: `emotional-wellness-tracker/frontend`
- [ ] Run: `npm run dev`
- [ ] See: "VITE v7.x.x ready"
- [ ] See: "Local: http://localhost:5173/"
- [ ] No error messages

### Step 4: Browser
- [ ] Open: `http://localhost:5173`
- [ ] Page loads correctly
- [ ] No console errors (F12)

---

## 🎯 Feature Testing

### Emotion Form
- [ ] 6 emotion buttons visible (Happy, Sad, Angry, Calm, Anxious, Excited)
- [ ] Each button shows emoji
- [ ] Clicking emotion button highlights it
- [ ] Note textarea is visible
- [ ] Character counter works (0/500)
- [ ] Save button is visible
- [ ] Form has gradient purple background

### Saving Emotions
- [ ] Select an emotion
- [ ] Click "Save Emotion"
- [ ] See success message: "✓ Emotion saved successfully!"
- [ ] Form resets after save
- [ ] Emotion appears in history immediately

### Emotion History
- [ ] History section appears below analytics
- [ ] Shows "Total Entries" count
- [ ] Filter buttons work (All, 😊, 😢, etc.)
- [ ] Emotions display as cards
- [ ] Each card shows: emoji, emotion name, timestamp, note (if any)
- [ ] Cards have colored left border
- [ ] Hover effect works on cards

### Analytics Dashboard
- [ ] "7-Day Trend" chart displays
- [ ] Line chart shows correct data
- [ ] "Emotion Distribution" doughnut chart displays
- [ ] Colors match emotion types
- [ ] Insight cards show:
  - Total Entries (correct count)
  - This Week (correct count)
  - Most Frequent (correct emotion)
- [ ] Charts update when new emotion is saved

### Responsive Design
- [ ] Test on desktop (full width)
- [ ] Resize window to tablet size (768px)
- [ ] Resize window to mobile size (480px)
- [ ] All elements remain visible and functional
- [ ] Emotion buttons stack correctly on mobile

---

## 🔧 API Testing

### Backend Endpoints

#### GET /api/health
```bash
curl http://localhost:5000/api/health
```
- [ ] Returns: `{"success": true, "message": "Server is running"}`

#### POST /api/emotions
```bash
curl -X POST http://localhost:5000/api/emotions ^
  -H "Content-Type: application/json" ^
  -d "{\"emotion\":\"Happy\",\"note\":\"Test note\"}"
```
- [ ] Returns: `{"success": true, "message": "Emotion saved successfully"}`
- [ ] Data includes `_id`, `emotion`, `note`, `createdAt`

#### GET /api/emotions
```bash
curl http://localhost:5000/api/emotions
```
- [ ] Returns: `{"success": true, "count": X, "data": [...]}`
- [ ] Data array contains all saved emotions
- [ ] Sorted by newest first

---

## 💾 Database Verification

### MongoDB Compass Check
- [ ] Open MongoDB Compass
- [ ] Navigate to: `emotionalTracker` database
- [ ] Find: `emotions` collection
- [ ] Verify documents exist
- [ ] Each document has:
  - _id (ObjectId)
  - emotion (String)
  - note (String)
  - createdAt (Date)
- [ ] No duplicate entries unless intentional

---

## 🎨 UI/UX Testing

### Visual Design
- [ ] Gradient backgrounds look smooth
- [ ] Colors are vibrant and appealing
- [ ] Font is readable (Inter font loaded)
- [ ] Spacing looks balanced
- [ ] No overlapping elements
- [ ] Icons/emojis render correctly

### Animations
- [ ] Emotion buttons have hover effect
- [ ] Submit button animates on hover
- [ ] Success/error messages slide in
- [ ] Loading spinner works
- [ ] Chart animations play on load

### Accessibility
- [ ] All buttons are clickable
- [ ] Form inputs are focusable
- [ ] Color contrast is sufficient
- [ ] Text is legible

---

## 🐛 Error Testing

### Network Errors
- [ ] Stop backend server
- [ ] Try to save emotion
- [ ] Error message appears: "Failed to connect to server"
- [ ] Retry button works when backend restarts

### MongoDB Errors
- [ ] Stop MongoDB Compass
- [ ] Try to start backend
- [ ] See error: "MongoDB Connection Error"
- [ ] Helpful message appears

### Validation Errors
- [ ] Try to save without selecting emotion
- [ ] Error message: "Please select an emotion"
- [ ] Form doesn't submit

---

## 📊 Data Integrity

### Multiple Entries
- [ ] Save 10+ different emotions
- [ ] All appear in history
- [ ] Count updates correctly
- [ ] Charts update with new data
- [ ] No duplicate entries

### Different Emotion Types
- [ ] Save at least one of each emotion type
- [ ] Doughnut chart shows all 6 types
- [ ] Colors are distinct
- [ ] Percentages add up to 100%

### Notes
- [ ] Save emotion with note
- [ ] Save emotion without note
- [ ] Both display correctly
- [ ] Long notes (400+ chars) display properly
- [ ] Note formatting preserved

---

## ⚡ Performance

### Page Load
- [ ] Initial page load < 3 seconds
- [ ] Charts render smoothly
- [ ] No lag when clicking buttons

### Data Fetching
- [ ] Emotions load quickly
- [ ] Loading indicator shows during fetch
- [ ] No flickering

### Form Submission
- [ ] Save emotion responds < 1 second
- [ ] Optimistic UI updates
- [ ] No double submissions

---

## 🔄 End-to-End Flow

### Complete User Journey
1. [ ] Open application
2. [ ] Select "Happy" emotion
3. [ ] Type note: "Great day at work!"
4. [ ] Click "Save Emotion"
5. [ ] See success message
6. [ ] Verify emotion in history
7. [ ] Check MongoDB Compass for entry
8. [ ] Repeat with different emotions
9. [ ] View analytics charts
10. [ ] Filter history by emotion type
11. [ ] Refresh page - data persists

---

## ✅ Final Verification

### Documentation
- [ ] README.md is complete
- [ ] QUICKSTART.md is accurate
- [ ] All file paths are correct
- [ ] Command examples work

### Code Quality
- [ ] No console errors
- [ ] No TypeScript errors (if applicable)
- [ ] No missing dependencies
- [ ] .env file is configured

### Deployment Ready
- [ ] All features working
- [ ] No critical bugs
- [ ] Performance acceptable
- [ ] UI polished

---

## 📝 Test Results Log

**Date**: _________________
**Tester**: _________________

**Overall Status**: ⭐⭐⭐⭐⭐

**Issues Found**:
- [ ] None
- [ ] Minor (cosmetic)
- [ ] Major (functionality)
- [ ] Critical (app breaking)

**Notes**:
_____________________________________
_____________________________________
_____________________________________

---

**PASS** ✅ / **FAIL** ❌: __________

If PASS: Application is ready to use! 🎉
If FAIL: Review issues and retest failed items.
