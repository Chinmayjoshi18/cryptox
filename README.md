# CryptoX - Binance Futures Clone

An EXACT clone of Binance Futures interface - a comprehensive cryptocurrency paper trading application with 100% feature and layout match, built with React, TypeScript, and modern web technologies.

## ⚡ FULLY ENHANCED PROFESSIONAL TRADING PLATFORM!

This application now includes **professional-grade improvements** making it a complete trading platform:

### Latest Enhancements ✨ (v1.5.0)
- 🎨 **Professional UI** - Inspired by Binance, Bybit & OKX design
- 🔀 **Cross/Isolated Margin** - Professional margin mode selector
- 💰 **TP/SL Orders** - Take Profit & Stop Loss integration
- 📊 **Risk Management** - Real-time position risk monitoring
- 📖 **Enhanced Order Book** - Bigger fonts, better contrast, professional design
- 🔀 **Spot & Futures Trading** - Switch between trading modes with up to 125x leverage
- ⚡ **Dynamic Leverage** - 11 presets + custom leverage (1x-125x)
- 📊 **Margin Display** - Clear margin requirements and position sizing
- 📊 **Volume Charts** - Trading volume histogram with color coding
- ⏱️ **6 Timeframes** - Switch between 1m, 5m, 15m, 1H, 4H, 1D
- 📈 **Chart Types** - Toggle between Candlestick and Line charts

### Core Features 🎯
- 🔔 **Toast Notifications** - Real-time feedback for all actions
- 🎯 **Intelligent Order Matching** - Automatic order execution
- 🖱️ **Click-to-Fill** - Click order book prices to auto-fill orders
- ⌨️ **Keyboard Shortcuts** - Trade faster with hotkeys (Ctrl/Cmd + B/S/L/M/K)
- 📊 **Portfolio Dashboard** - Complete performance statistics
- ⚠️ **Advanced Validation** - Smart warnings and error prevention
- ⚡ **Auto-Execution** - Limit orders execute automatically

**👉 See [NEW_FEATURES.md](NEW_FEATURES.md) for latest updates!**  
**👉 See [FEATURES_SUMMARY.md](FEATURES_SUMMARY.md) for complete details!**

## ✨ Core Features (All Fully Functional)

### 🎯 Enhanced Trading Features
- **🆕 Cross/Isolated Margin**: Professional margin mode selector (v1.5.0)
- **🆕 TP/SL Orders**: Take Profit & Stop Loss for risk management (v1.5.0)
- **🆕 Risk Monitor**: Real-time position risk display with warnings (v1.5.0)
- **🆕 Spot & Futures Modes**: Switch between traditional spot trading and leveraged futures trading
- **🆕 Leverage Control**: Adjust leverage from 1x to 125x with 11 quick presets or custom input
- **🆕 Margin Trading**: Clear display of margin requirements and position sizes
- **Real-time Price Updates**: Simulated WebSocket connections for live cryptocurrency price feeds
- **Multiple Trading Pairs**: Support for BTC, ETH, SOL, BNB, XRP, ADA, DOGE, and AVAX against USDT
- **Intelligent Order Types**: 
  - 🔥 Market Orders (instant execution with slippage calculation)
  - 🔥 Limit Orders (automatic execution when price reached)
  - 🔥 Stop-Limit Orders (automatic trigger and conversion)
- **Advanced Charts**: TradingView-style candlestick charts with real-time updates
- **Interactive Order Book**: Live bid/ask depth with **click-to-fill** functionality
- **Recent Trades**: Real-time trade feed showing market activity
- **Toast Notifications**: Professional notifications for all trading actions
- **Keyboard Shortcuts**: Speed up trading with hotkeys (Ctrl/Cmd + B/S/L/M/K)

### 💼 Portfolio Management
- **Virtual Balance**: Start with 10,000 USDT paper trading balance
- **Position Tracking**: Monitor open positions with real-time P&L
- **Order Management**: View and cancel pending orders
- **Order History**: Complete history of executed and cancelled orders
- **Multi-Currency Support**: Track balances across multiple cryptocurrencies
- **🆕 Portfolio Dashboard**: Complete statistics with win rate, total P&L, and performance metrics
- **🆕 Auto-Execution**: Orders execute automatically when conditions are met

### 🎨 User Interface
- **Dark Theme**: Professional dark theme matching OKX's design
- **Responsive Layout**: Optimized for different screen sizes
- **Real-time Updates**: All data updates automatically
- **Intuitive Controls**: Easy-to-use order placement interface
- **🆕 Click-to-Fill**: Click any order book price to auto-fill trade form
- **🆕 Percentage Sizing**: One-click buttons for 25%, 50%, 75%, 100% of balance
- **🆕 Smart Warnings**: Visual alerts for price deviation and high slippage
- **🆕 Toast Notifications**: Smooth slide-in notifications with animations

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **State Management**: Zustand
- **Charts**: Lightweight Charts (TradingView library)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 🚀 Quick Start

### Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at **http://localhost:3000**

### 📖 New User?
Read the **[QUICK_START.md](QUICK_START.md)** guide for a complete tutorial!

### 🔧 Developer?
Check out **[IMPROVEMENTS.md](IMPROVEMENTS.md)** for technical documentation!

### Build

```bash
# Build for production
npm run build
```

### Preview Production Build

```bash
# Preview production build
npm run preview
```

## 📖 Usage Guide

### Quick Trading Guide

1. **Select a Trading Pair**: Click on any pair in the market bar at the top
2. **View Market Data**: Check the price chart, order book, and recent trades
3. **Place an Order** (3 ways!):
   - **Fast**: Click price in order book → auto-fills trade form ⚡
   - **Quick**: Use keyboard shortcuts (Ctrl/Cmd + B/S/L/M/K) ⌨️
   - **Manual**: Choose order type, enter price and amount
4. **Monitor Positions**: View your open positions and P&L in the bottom panel
5. **Track Performance**: Click "Portfolio" tab for complete statistics 📊
6. **Manage Orders**: Cancel pending orders or view order history

### 🆕 New Features to Try

#### Click-to-Fill from Order Book
1. Look at the Order Book (right side)
2. Hover over any price (green or red)
3. Click the price
4. Trade panel auto-fills with that price!

#### Keyboard Shortcuts
- `Ctrl/Cmd + B` = Buy
- `Ctrl/Cmd + S` = Sell
- `Ctrl/Cmd + L` = Limit Order
- `Ctrl/Cmd + M` = Market Order
- Click keyboard icon (⌨️) in header to view all

#### Automatic Order Execution
1. Place a limit order below/above current price
2. Wait for market price to reach your limit
3. Order executes automatically! ✅
4. Get notification and see updated position

### Order Types

- **Market Order**: Executes immediately at current market price
- **Limit Order**: Executes when market reaches your specified price
- **Stop-Limit Order**: Places a limit order when stop price is triggered

### Portfolio Features

- **Available Balance**: Shown in the header and trade panel
- **Positions**: Track all open positions with entry price and current P&L
- **Order History**: Review all past orders (filled and cancelled)

## Project Structure

```
CryptoX/
├── src/
│   ├── components/         # React components
│   │   ├── Header.tsx     # Top navigation bar
│   │   ├── MarketBar.tsx  # Trading pair selector
│   │   ├── TradingView.tsx # Main trading interface
│   │   ├── PriceChart.tsx # Candlestick chart
│   │   ├── OrderBook.tsx  # Order book display
│   │   ├── TradePanel.tsx # Order placement form
│   │   ├── RecentTrades.tsx # Recent trades list
│   │   ├── OrdersPanel.tsx # Orders management
│   │   ├── PositionsPanel.tsx # Positions display
│   │   └── MarketStats.tsx # 24h market statistics
│   ├── services/          # Business logic
│   │   └── marketDataService.ts # Simulated market data
│   ├── store/             # State management
│   │   └── useTradingStore.ts # Zustand store
│   ├── types/             # TypeScript types
│   │   └── index.ts       # Type definitions
│   ├── App.tsx            # Root component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind config
└── vite.config.ts         # Vite config
```

## Features in Detail

### Market Data Simulation

The application simulates realistic market conditions:
- Price movements with configurable volatility
- Realistic order book depth
- Random trade generation
- 24-hour statistics tracking

### Paper Trading Engine

- **Order Matching**: Simulates order execution based on market conditions
- **Balance Management**: Tracks available and locked funds
- **Position Tracking**: Calculates P&L in real-time
- **Order Lifecycle**: Handles pending, filled, and cancelled states

### Safety Features

- **Balance Validation**: Prevents orders exceeding available balance
- **Order Validation**: Validates price and amount inputs
- **Risk-Free Trading**: All trading is simulated - no real funds at risk

## Customization

### Adding New Trading Pairs

Edit `src/services/marketDataService.ts`:

```typescript
private basePrices: Record<string, number> = {
  'YOUR-PAIR': 100,  // Add your pair here
};
```

Then add to the market bar in `src/components/MarketBar.tsx`.

### Adjusting Initial Balance

Edit `src/store/useTradingStore.ts`:

```typescript
balances: [
  { currency: 'USDT', total: 10000, available: 10000, locked: 0 },
  // Modify amounts as needed
],
```

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme.

## Performance

- Optimized real-time updates
- Efficient state management with Zustand
- Lightweight chart rendering
- Minimal re-renders with React best practices

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 📚 Documentation

- **[FEATURES_SUMMARY.md](FEATURES_SUMMARY.md)** - Complete feature overview with examples
- **[QUICK_START.md](QUICK_START.md)** - Beginner-friendly tutorial
- **[IMPROVEMENTS.md](IMPROVEMENTS.md)** - Technical documentation for developers

## 🎯 Feature Status

### ✅ Fully Implemented
- Toast notification system
- Intelligent order matching engine
- Automatic order execution (limit & stop-limit)
- Click-to-fill order book
- Keyboard shortcuts
- Portfolio performance dashboard
- Advanced order validation
- Slippage calculation
- Price deviation warnings
- Real-time P&L tracking

### 🔜 Future Enhancements
- Volume bars on chart
- Multiple timeframes (1m, 5m, 15m, 1H, 4H, 1D)
- Technical indicators (MA, RSI, MACD)
- Trade confirmation modal
- Settings panel with customization
- Export trade history as CSV
- Performance charts over time

## License

MIT License - feel free to use this project for learning and development.

## Disclaimer

This is a paper trading application for educational purposes only. No real cryptocurrency trading occurs, and no real funds are at risk. This application does not provide financial advice.

## Support

For issues or questions, please open an issue on the repository.

---

Built with ❤️ for crypto traders and learners


