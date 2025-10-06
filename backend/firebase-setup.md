# Firebase Setup Instructions

## 🔥 To Enable Google Authentication:

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Follow the setup wizard

### 2. Enable Authentication
1. In your Firebase project, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Google" sign-in provider
5. Add your domain to authorized domains

### 3. Create Web App
1. In Firebase project overview, click the web icon `</>`
2. Register your app with a name like "CurriculumAI"
3. Copy the Firebase config object

### 4. Set Environment Variables
Create a `.env.local` file in your project root with:

```bash
REACT_APP_FIREBASE_API_KEY=your-api-key-here
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789012
REACT_APP_FIREBASE_APP_ID=1:123456789012:web:abcdefghijklmnop
REACT_APP_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 5. Enable Firestore (Optional)
1. Go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" for development

## 🚀 Testing Authentication

After setup:
1. Restart your React app: `npm start`
2. Click "Login with Google" - it should open Google sign-in popup
3. After successful login, you'll be redirected to the dashboard
4. Your name will appear in the navigation bar

## 🔧 Current Fallback
Without Firebase setup, the buttons will show error messages but won't crash the app.

## 📧 Demo Mode
The "Get Demo" button works without Firebase - it's just a form submission that shows an alert.
