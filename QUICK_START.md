# CryptoX Quick Start Guide

## 🚀 Getting Started

### Start the Application
```bash
npm run dev
```
Access at: **http://localhost:3000**

---

## 🎯 First Time User Guide

### 1. **Starting Balance**
You start with **$10,000 USDT** in paper money - visible in the header.

### 2. **Select a Trading Pair**
Click on any pair in the market bar:
- BTC-USDT, ETH-USDT, SOL-USDT, etc.
- Real-time prices update automatically

### 3. **Place Your First Order**

#### Quick Method (Market Order):
1. Click "Market" tab in trade panel (right side)
2. Enter amount (e.g., 0.01 BTC)
3. Click green "Buy BTC" button
4. ✅ Order executes instantly!

#### Advanced Method (Limit Order):
1. Click "Limit" tab
2. **Quick Tip:** Click any price in the order book to auto-fill!
3. Or enter your desired price manually
4. Enter amount
5. Click "Buy" or "Sell"
6. Order appears in "Open Orders" tab
7. It executes automatically when market price reaches your limit

#### Professional Method (Stop-Limit):
1. Click "Stop-Limit" tab
2. Enter stop price (trigger price)
3. Enter limit price (execution price)
4. Enter amount
5. Place order
6. Converts to limit order when stop price is reached

---

## ⚡ Power User Features

### 🎹 Keyboard Shortcuts
Press these combos for quick trading:
- **Ctrl/Cmd + B** = Switch to Buy
- **Ctrl/Cmd + S** = Switch to Sell  
- **Ctrl/Cmd + L** = Limit order
- **Ctrl/Cmd + M** = Market order
- **Ctrl/Cmd + K** = Stop-Limit order
- **Esc** = Clear focus

📍 Click the keyboard icon in header to view all shortcuts anytime!

### 🖱️ Click-to-Fill
1. Hover over any price in the order book
2. Click the price
3. Trade panel auto-fills with that price
4. Adjust amount and place order

### 📊 Percentage Sizing
Use the 25%, 50%, 75%, 100% buttons to instantly calculate position sizes based on your available balance.

---

## 📱 Interface Overview

### **Header** (Top)
- **CryptoX Logo** - Brand
- **Trade/Markets/Portfolio** - Navigation
- **Balance Display** - Your available USDT
- **Keyboard Icon** - View shortcuts
- **Settings Icon** - App settings
- **User Icon** - Profile

### **Market Bar** (Second Row)
- **Trading Pairs** - Click to switch
- **Prices & Changes** - Real-time updates
- **Color Coded** - Green=up, Red=down

### **Main Area** (Center)
- **Top Mini Bar** - 24h High, Low, Volume, Change
- **Price Chart** - Candlestick chart with real-time updates
- **Bottom Tabs** - Positions, Orders, History, Portfolio

### **Right Sidebar**
- **Order Book** - Bid/Ask prices (click to auto-fill!)
- **Recent Trades** - Live trade feed
- **Trade Panel** - Place orders here

---

## 🎓 Tutorial: Complete a Trade

### Example: Buy 0.1 BTC

1. **Select BTC-USDT** from market bar
   
2. **Choose Order Type:**
   - Market = Buy now at current price
   - Limit = Buy when price drops to X
   - Stop-Limit = Buy when price rises to X

3. **Set Price** (for limit orders):
   - Click a green price in order book (bids), or
   - Type manually, or
   - Use current market price

4. **Enter Amount:**
   - Type: `0.1`
   - Or use percentage buttons
     - 25% = Use 1/4 of balance
     - 100% = Use all available balance

5. **Click "Buy BTC"**
   - ✅ Toast notification confirms
   - Check "Positions" tab to see your position
   - Watch real-time P&L update!

---

## 📊 Monitoring Your Trades

### View Positions
**Positions Tab** (Bottom panel)
- See all open positions
- Real-time P&L in $ and %
- Entry price vs Current price
- Color-coded: Green=profit, Red=loss

### Manage Orders
**Open Orders Tab**
- View pending limit/stop-limit orders
- Click ❌ to cancel any order
- Funds automatically unlock on cancel

### Check History
**Order History Tab**
- Complete record of all trades
- Shows: Price, Amount, Status, Time
- Filter by status (filled/cancelled)

### Portfolio Stats
**Portfolio Tab**
- Total portfolio value
- Overall P&L
- Win rate with visual bar
- Total trades count
- Available vs Locked balance

---

## 🎨 Visual Indicators

### Colors
- 🟢 **Green** = Positive/Buy/Profit
- 🔴 **Red** = Negative/Sell/Loss
- 🔵 **Blue** = Information
- 🟡 **Yellow** = Warning

### Notifications (Top Right)
- ✅ **Green** = Success (order filled)
- ❌ **Red** = Error (insufficient balance)
- ℹ️ **Blue** = Info (order placed)
- ⚠️ **Yellow** = Warning (high slippage)

---

## ⚠️ Common Warnings & What They Mean

### "Insufficient Balance"
You don't have enough funds. Solution:
- Reduce order amount
- Cancel other pending orders to free up funds
- Close positions to release capital

### "Price is X% above/below market"
Your limit price is far from current price. This means:
- Order might not execute soon
- Check if you entered correct price
- Consider adjusting closer to market

### "High slippage detected"
Market order will execute at worse price due to low liquidity.
- Use limit order instead for better price
- Reduce order size
- Or proceed if urgent

### "Insufficient liquidity"
Not enough orders in book to fill your market order.
- Reduce order size
- Use limit order instead
- Wait for more liquidity

---

## 💡 Pro Tips

1. **Start Small** - Test with small amounts first
2. **Use Limit Orders** - Better prices than market orders
3. **Watch the Order Book** - Click prices to auto-fill
4. **Check Slippage** - Large orders may have price impact
5. **Monitor P&L** - Portfolio tab shows overall performance
6. **Keyboard Shortcuts** - Speed up your trading flow
7. **Set Stop-Limits** - Protect against adverse moves
8. **Review History** - Learn from past trades

---

## 🎯 Trading Strategies to Try

### 1. Scalping (Quick Trades)
- Use market orders for instant execution
- Small profit targets (1-2%)
- High frequency

### 2. Swing Trading (Hold Positions)
- Use limit orders for better entry
- Wait for price targets
- Medium-term holds

### 3. Dollar Cost Averaging
- Buy same amount regularly
- Use limit orders at different prices
- Build position over time

### 4. Breakout Trading
- Use stop-limit orders above resistance
- Catch momentum moves
- Trail your stops

---

## 📈 Understanding Order Types

### Market Order
**When to use:**
- Need immediate execution
- Price less important than speed
- High liquidity markets

**Pros:** Fast execution
**Cons:** Price uncertainty, slippage

### Limit Order
**When to use:**
- Want specific price
- No rush to execute
- Willing to wait

**Pros:** Price control, no slippage
**Cons:** May not execute

### Stop-Limit Order
**When to use:**
- Breakout trading
- Stop losses
- Automated entries

**Pros:** Automated execution
**Cons:** Two prices to set

---

## 🔍 Troubleshooting

### Order Not Executing?
**Limit Order:**
- Check if price has reached your limit
- Market might not have reached your price yet
- Wait or adjust price

**Stop-Limit:**
- Stop price not triggered yet
- After trigger, limit price must also be reached

### Can't Place Order?
**Check:**
- Sufficient balance available?
- Price entered correctly?
- Amount is positive number?
- Order type selected?

### Position Not Showing?
- Check if order executed (Order History tab)
- Positions only show after order fills
- If sold entire position, it will disappear

---

## 📞 Features Summary

✅ Real-time price updates
✅ Three order types (Market, Limit, Stop-Limit)
✅ Automatic order execution
✅ Click-to-fill from order book
✅ Keyboard shortcuts
✅ Portfolio statistics
✅ Real-time P&L tracking
✅ Order history
✅ Toast notifications
✅ Price warnings
✅ Slippage protection
✅ Balance validation

---

## 🎊 Have Fun Trading!

Remember: This is **paper trading** - no real money at risk!

Perfect for:
- Learning to trade
- Testing strategies
- Practicing order types
- Understanding market dynamics
- Building confidence

**Questions?** Check `IMPROVEMENTS.md` for detailed feature documentation.

**Happy Trading!** 🚀📈💰

