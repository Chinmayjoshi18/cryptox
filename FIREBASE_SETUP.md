# 🔥 Firebase Setup Guide

Follow these steps to set up Firebase Authentication for CryptoX:

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `CryptoX` (or your preferred name)
4. (Optional) Enable Google Analytics
5. Click **"Create project"**

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click the **Web icon** (`</>`)
2. Register app with nickname: `CryptoX Web`
3. **DO NOT** check "Set up Firebase Hosting"
4. Click **"Register app"**
5. Copy the configuration object (you'll need this later)

## Step 3: Enable Authentication Methods

1. In the left sidebar, click **"Build"** → **"Authentication"**
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab

### Enable Email/Password:
- Click on **"Email/Password"**
- Toggle **"Enable"** to ON
- Click **"Save"**

### Enable Google Sign-In:
- Click on **"Google"**
- Toggle **"Enable"** to ON
- Enter project support email
- Click **"Save"**

## Step 4: Configure Your App

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and replace the placeholder values with your Firebase config:
   ```env
   VITE_FIREBASE_API_KEY=AIzaSy...
   VITE_FIREBASE_AUTH_DOMAIN=cryptox-xxxxx.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=cryptox-xxxxx
   VITE_FIREBASE_STORAGE_BUCKET=cryptox-xxxxx.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
   ```

3. Update `src/config/firebase.ts`:
   ```typescript
   const firebaseConfig = {
     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
     projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
     storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
     messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
     appId: import.meta.env.VITE_FIREBASE_APP_ID,
   };
   ```

## Step 5: Configure Authorized Domains

1. In Firebase Console → **Authentication** → **Settings** → **Authorized domains**
2. Add your domains:
   - `localhost` (for development)
   - Your production domain (e.g., `cryptox.com`)

## Step 6: Test Authentication

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Click **"Sign Up"** in the header
3. Create an account with email/password
4. Try signing in with Google

## 🎯 Features Enabled

✅ **Email/Password Authentication**
- Sign up with email
- Sign in with email
- Password validation
- Error handling

✅ **Google Authentication**
- One-click Google sign-in
- Automatic account creation
- Profile sync

✅ **User Session Management**
- Persistent sessions
- Auto sign-in on refresh
- Secure sign out

✅ **User Interface**
- Beautiful auth modal
- Form validation
- Loading states
- Error messages
- User dropdown menu

## 🔒 Security Best Practices

1. **Never commit `.env` file** - Already in `.gitignore`
2. **Use different projects** for development/production
3. **Enable App Check** for production (prevents abuse)
4. **Set up email verification** (optional but recommended)
5. **Configure password policies** in Firebase Console

## 📱 Optional: Email Verification

To require email verification:

1. In Firebase Console → **Authentication** → **Settings**
2. Click **"Edit template"** for email verification
3. Customize the email template
4. In your code, add after sign up:
   ```typescript
   await sendEmailVerification(user);
   ```

## 🚀 Ready to Go!

Your authentication system is now fully functional with:
- ✅ Secure user registration
- ✅ Email/password login
- ✅ Google OAuth
- ✅ Session persistence
- ✅ User profile management

Happy trading! 📈

---

## Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Make sure you've enabled Email/Password in Authentication methods

### "Firebase: Error (auth/unauthorized-domain)"
- Add your domain to Authorized domains in Firebase Console

### "Firebase: Error (auth/api-key-not-valid)"
- Double-check your API key in `.env` file

### Google Sign-In popup blocked
- Allow popups for localhost in your browser
- Add your domain to Authorized domains

Need help? Check the [Firebase Auth Documentation](https://firebase.google.com/docs/auth)

