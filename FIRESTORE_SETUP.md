# 🗄️ Firestore Database Setup Guide

Complete guide to set up Firestore for CryptoX trading data.

## Step 1: Enable Firestore in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your **CryptoX** project
3. In the left sidebar, click **"Build"** → **"Firestore Database"**
4. Click **"Create database"**

## Step 2: Choose Starting Mode

You'll see two options:

### Option A: Production Mode (Recommended for Learning)
- **Security:** Requires authentication to read/write
- **Best for:** Learning and development
- Click **"Start in production mode"**
- Click **"Next"**

### Option B: Test Mode (Not Recommended)
- **Security:** Anyone can read/write (unsafe!)
- **Best for:** Quick prototyping only
- ⚠️ Data is public - not recommended

## Step 3: Choose Cloud Firestore Location

1. Select a location closest to you:
   - **US:** `us-central1` or `us-east1`
   - **Europe:** `europe-west1`
   - **Asia:** `asia-southeast1`

2. ⚠️ **Important:** Location cannot be changed later!

3. Click **"Enable"**

Wait 1-2 minutes for Firestore to be created...

## Step 4: Set Up Security Rules

Security rules control who can read/write data.

### For CryptoX (Users can only access their own data):

1. In Firestore, click the **"Rules"** tab
2. Replace the existing rules with:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper function to check if user owns the document
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    // Users collection - users can only read/write their own data
    match /users/{userId} {
      allow read, write: if isOwner(userId);
      
      // User's orders subcollection
      match /orders/{orderId} {
        allow read, write: if isOwner(userId);
      }
      
      // User's positions subcollection
      match /positions/{positionId} {
        allow read, write: if isOwner(userId);
      }
      
      // User's trade history subcollection
      match /trades/{tradeId} {
        allow read, write: if isOwner(userId);
      }
      
      // User's balance history subcollection
      match /balanceHistory/{historyId} {
        allow read, write: if isOwner(userId);
      }
      
      // User's favorites/watchlist
      match /favorites/{favoriteId} {
        allow read, write: if isOwner(userId);
      }
      
      // User's price alerts
      match /alerts/{alertId} {
        allow read, write: if isOwner(userId);
      }
      
      // User's settings
      match /settings/{settingId} {
        allow read, write: if isOwner(userId);
      }
    }
    
    // Leaderboard (optional) - everyone can read, only system can write
    match /leaderboard/{entryId} {
      allow read: if true;
      allow write: if false; // Only server can write (via Cloud Functions)
    }
  }
}
```

3. Click **"Publish"**

### What These Rules Do:

✅ **Users can only access their own data** (via `userId`)  
✅ **Must be logged in** to read/write anything  
✅ **Prevents data theft** - User A can't see User B's trades  
✅ **Subcollections are protected** - All user data is secure  

## Step 5: Database Structure

Your Firestore will be organized like this:

```
📦 Firestore Database
├── 👥 users/
│   ├── {userId}/
│   │   ├── profile
│   │   │   ├── email: string
│   │   │   ├── displayName: string
│   │   │   ├── createdAt: timestamp
│   │   │   └── totalTrades: number
│   │   │
│   │   ├── 📊 orders/ (subcollection)
│   │   │   ├── {orderId}/
│   │   │   │   ├── symbol: string
│   │   │   │   ├── type: string
│   │   │   │   ├── side: string
│   │   │   │   ├── price: number
│   │   │   │   ├── amount: number
│   │   │   │   ├── status: string
│   │   │   │   └── createdAt: timestamp
│   │   │
│   │   ├── 💼 positions/ (subcollection)
│   │   │   ├── {positionId}/
│   │   │   │   ├── symbol: string
│   │   │   │   ├── side: string
│   │   │   │   ├── amount: number
│   │   │   │   ├── entryPrice: number
│   │   │   │   ├── leverage: number
│   │   │   │   └── openedAt: timestamp
│   │   │
│   │   ├── 📈 trades/ (subcollection)
│   │   │   ├── {tradeId}/
│   │   │   │   ├── symbol: string
│   │   │   │   ├── side: string
│   │   │   │   ├── price: number
│   │   │   │   ├── amount: number
│   │   │   │   ├── pnl: number
│   │   │   │   └── executedAt: timestamp
│   │   │
│   │   ├── 💰 balances/
│   │   │   ├── current/
│   │   │   │   ├── USDT: number
│   │   │   │   ├── BTC: number
│   │   │   │   └── updatedAt: timestamp
│   │   │
│   │   ├── ⭐ favorites/ (subcollection)
│   │   │   ├── {favoriteId}/
│   │   │   │   ├── symbol: string
│   │   │   │   └── addedAt: timestamp
│   │   │
│   │   ├── 🔔 alerts/ (subcollection)
│   │   │   ├── {alertId}/
│   │   │   │   ├── symbol: string
│   │   │   │   ├── targetPrice: number
│   │   │   │   ├── condition: string
│   │   │   │   └── createdAt: timestamp
│   │   │
│   │   └── ⚙️ settings/
│   │       └── preferences/
│   │           ├── theme: string
│   │           ├── tradingMode: string
│   │           ├── defaultLeverage: number
│   │           └── notifications: boolean
│   │
│   └── {anotherUserId}/
│       └── ... (same structure)
│
└── 🏆 leaderboard/ (optional)
    ├── {entryId}/
    │   ├── userId: string
    │   ├── displayName: string
    │   ├── totalPnL: number
    │   ├── winRate: number
    │   └── updatedAt: timestamp
```

## Step 6: Create Initial Test Data (Optional)

To test if Firestore is working:

1. In Firestore Console, click **"Start collection"**
2. Collection ID: `users`
3. Click **"Next"**
4. Document ID: `test-user`
5. Add field:
   - Field: `email`
   - Type: `string`
   - Value: `test@example.com`
6. Click **"Save"**

You should see your first document! 🎉

## Step 7: Enable Indexes (For Better Performance)

Some queries need indexes. Firebase will auto-create them when needed, but you can pre-create:

1. Go to **"Indexes"** tab
2. Click **"Add index"**
3. Create these indexes:

### Index 1: Orders by Time
- Collection: `users/{userId}/orders`
- Fields:
  - `createdAt` - Descending
  - `status` - Ascending
- Click **"Create"**

### Index 2: Trades by Time
- Collection: `users/{userId}/trades`
- Fields:
  - `executedAt` - Descending
  - `symbol` - Ascending
- Click **"Create"**

## Step 8: Monitor Usage

1. Go to **"Usage"** tab
2. Monitor:
   - **Reads:** How many documents read
   - **Writes:** How many documents written
   - **Deletes:** How many documents deleted

### Free Tier Limits:
- ✅ 50,000 reads per day
- ✅ 20,000 writes per day
- ✅ 20,000 deletes per day
- ✅ 1 GB storage

This is MORE than enough for personal use! 🎉

## Step 9: Backup Strategy (Optional but Recommended)

1. Go to **Project Settings** → **Integrations**
2. Enable **"Cloud Firestore Backup"** (paid feature)
3. Or use **Firebase CLI** for manual exports

## ✅ Verification Checklist

- [ ] Firestore Database created
- [ ] Location selected (cannot be changed)
- [ ] Security rules published
- [ ] Test collection created
- [ ] Rules tested (try reading/writing data)
- [ ] Indexes created (optional but recommended)

## 🔒 Security Best Practices

✅ **DO:**
- Use security rules to protect data
- Validate data on the server side
- Use user authentication
- Monitor usage regularly

❌ **DON'T:**
- Use "Test mode" in production
- Store sensitive data (passwords, API keys)
- Allow public read/write access
- Forget to set up indexes

## 🐛 Troubleshooting

### "Missing or insufficient permissions"
- Check security rules are published
- Ensure user is authenticated
- Verify userId matches auth.uid

### "Index not found" error
- Click the error link to auto-create index
- Or manually create in "Indexes" tab
- Wait 2-5 minutes for index to build

### Data not syncing
- Check internet connection
- Verify Firestore is enabled
- Check browser console for errors

## 🎯 Next Steps

Once Firestore is set up:
1. ✅ Your app will use it automatically
2. 📊 User data will sync across devices
3. 💾 All trading history will be saved
4. 🔄 Real-time updates will work

## 📚 Resources

- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Security Rules Guide](https://firebase.google.com/docs/firestore/security/get-started)
- [Data Modeling Best Practices](https://firebase.google.com/docs/firestore/data-model)
- [Pricing Calculator](https://firebase.google.com/pricing)

---

## Ready? ✅

Your Firestore database is now configured and ready to use!

The app will automatically start saving data to Firestore once you sign in with Firebase Authentication.

Happy trading! 🚀📈

