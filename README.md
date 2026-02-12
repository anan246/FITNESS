# FitAI - AI-Powered Fitness App

A beautiful, modern fitness tracking application with AI chatbot powered by Google Gemini, built with React, Firebase, and Zustand.

## Features

- 🔐 **Firebase Authentication** - Email/Password & Google Sign-in
- 🤖 **AI Fitness Coach** - Powered by Google Gemini AI
- 💪 **Workout Tracking** - Log and track your exercises
- 🍎 **Nutrition Logging** - Monitor your daily calorie intake
- 🎯 **Goal Setting** - Set and track fitness goals
- 📊 **Progress Analytics** - Visualize your fitness journey
- 🎨 **Beautiful UI** - Modern glassmorphism design with Tailwind CSS

## Tech Stack

- React 18 + Vite
- Firebase (Authentication & Firestore)
- Zustand (State Management)
- Google Gemini AI
- Tailwind CSS
- Recharts (Data Visualization)
- Lucide React (Icons)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password & Google)
4. Enable Firestore Database
5. Copy your Firebase config

### 3. Google Gemini API Setup

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key for Gemini

### 4. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### 5. Run the App

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Features Overview

### Dashboard
- View daily workout count
- Track calorie consumption
- Monitor weekly goals
- Visualize weight progress

### Workouts
- Quick-add workout templates
- Custom workout logging
- Track duration and calories burned
- View workout history

### Nutrition
- Log meals with calorie tracking
- Quick-add meal templates
- Daily calorie goal progress
- Meal history

### Goals
- Set weight goals
- Configure daily calorie targets
- Set weekly workout goals
- Log weight progress

### AI Coach
- Chat with Gemini AI fitness coach
- Get personalized workout advice
- Nutrition guidance
- Motivation and tips

## Project Structure

```
FITNESS/
├── src/
│   ├── components/
│   │   ├── Auth.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Workouts.jsx
│   │   ├── Nutrition.jsx
│   │   ├── Goals.jsx
│   │   └── Chatbot.jsx
│   ├── config/
│   │   └── firebase.js
│   ├── services/
│   │   └── gemini.js
│   ├── store/
│   │   └── index.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── .env
```

## License

MIT
