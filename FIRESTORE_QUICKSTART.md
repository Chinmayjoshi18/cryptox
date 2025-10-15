# ⚡ Firestore Quick Start (5 Minutes)

Too long? Here's the express version:

## 1. Enable Firestore (2 min)

1. Go to https://console.firebase.google.com/
2. Select your CryptoX project
3. Click **Firestore Database** → **Create database**
4. Choose **"Production mode"**
5. Select closest location (can't change later!)
6. Click **Enable**

## 2. Set Security Rules (1 min)

1. Click **"Rules"** tab
2. Copy-paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      match /{document=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

3. Click **"Publish"**

## 3. Done! ✅

That's it! Your Firestore is ready.

The app will automatically:
- Save all trades to cloud ☁️
- Sync across devices 📱💻
- Persist data permanently 💾

## Test It:

1. Sign up/login in the app
2. Place a trade
3. Open app on another device
4. See your trades synced! ✨

---

**Need details?** See `FIRESTORE_SETUP.md`

