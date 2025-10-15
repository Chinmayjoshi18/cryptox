import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  writeBatch
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Order, Position, Trade, Balance } from '../types';

// Firestore service for syncing trading data to cloud
class FirestoreService {
  private userId: string | null = null;

  setUserId(userId: string | null) {
    this.userId = userId;
  }

  getUserId(): string {
    if (!this.userId) {
      throw new Error('User not authenticated');
    }
    return this.userId;
  }

  // ==================== ORDERS ====================

  async saveOrder(order: Order): Promise<void> {
    if (!this.userId) return;
    
    const orderRef = doc(db, `users/${this.userId}/orders`, order.id);
    await setDoc(orderRef, {
      ...order,
      updatedAt: serverTimestamp(),
    });
  }

  async getOrders(): Promise<Order[]> {
    if (!this.userId) return [];

    const ordersRef = collection(db, `users/${this.userId}/orders`);
    const q = query(ordersRef, orderBy('timestamp', 'desc'), limit(100));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => doc.data() as Order);
  }

  subscribeToOrders(callback: (orders: Order[]) => void): () => void {
    if (!this.userId) return () => {};

    const ordersRef = collection(db, `users/${this.userId}/orders`);
    const q = query(ordersRef, orderBy('timestamp', 'desc'), limit(100));
    
    return onSnapshot(q, (snapshot) => {
      const orders = snapshot.docs.map(doc => doc.data() as Order);
      callback(orders);
    });
  }

  async deleteOrder(orderId: string): Promise<void> {
    if (!this.userId) return;
    
    const orderRef = doc(db, `users/${this.userId}/orders`, orderId);
    await deleteDoc(orderRef);
  }

  // ==================== POSITIONS ====================

  async savePosition(position: Position): Promise<void> {
    if (!this.userId) return;
    
    const positionId = `${position.symbol}-${position.side}`;
    const positionRef = doc(db, `users/${this.userId}/positions`, positionId);
    await setDoc(positionRef, {
      ...position,
      updatedAt: serverTimestamp(),
    });
  }

  async getPositions(): Promise<Position[]> {
    if (!this.userId) return [];

    const positionsRef = collection(db, `users/${this.userId}/positions`);
    const snapshot = await getDocs(positionsRef);
    
    return snapshot.docs.map(doc => doc.data() as Position);
  }

  subscribeToPositions(callback: (positions: Position[]) => void): () => void {
    if (!this.userId) return () => {};

    const positionsRef = collection(db, `users/${this.userId}/positions`);
    
    return onSnapshot(positionsRef, (snapshot) => {
      const positions = snapshot.docs.map(doc => doc.data() as Position);
      callback(positions);
    });
  }

  async deletePosition(symbol: string, side: 'long' | 'short'): Promise<void> {
    if (!this.userId) return;
    
    const positionId = `${symbol}-${side}`;
    const positionRef = doc(db, `users/${this.userId}/positions`, positionId);
    await deleteDoc(positionRef);
  }

  // ==================== BALANCES ====================

  async saveBalances(balances: Balance[]): Promise<void> {
    if (!this.userId) return;
    
    const balancesRef = doc(db, `users/${this.userId}/balances`, 'current');
    const balancesData: Record<string, any> = {
      updatedAt: serverTimestamp(),
    };
    
    balances.forEach(balance => {
      balancesData[balance.currency] = {
        available: balance.available,
        locked: balance.locked,
        total: balance.total,
      };
    });
    
    await setDoc(balancesRef, balancesData);
  }

  async getBalances(): Promise<Balance[]> {
    if (!this.userId) return [];

    const balancesRef = doc(db, `users/${this.userId}/balances`, 'current');
    const snapshot = await getDoc(balancesRef);
    
    if (!snapshot.exists()) return [];
    
    const data = snapshot.data();
    const balances: Balance[] = [];
    
    Object.keys(data).forEach(key => {
      if (key !== 'updatedAt') {
        balances.push({
          currency: key,
          available: data[key].available,
          locked: data[key].locked,
          total: data[key].total,
        });
      }
    });
    
    return balances;
  }

  subscribeToBalances(callback: (balances: Balance[]) => void): () => void {
    if (!this.userId) return () => {};

    const balancesRef = doc(db, `users/${this.userId}/balances`, 'current');
    
    return onSnapshot(balancesRef, (snapshot) => {
      if (!snapshot.exists()) {
        callback([]);
        return;
      }
      
      const data = snapshot.data();
      const balances: Balance[] = [];
      
      Object.keys(data).forEach(key => {
        if (key !== 'updatedAt') {
          balances.push({
            currency: key,
            available: data[key].available,
            locked: data[key].locked,
            total: data[key].total,
          });
        }
      });
      
      callback(balances);
    });
  }

  // ==================== TRADE HISTORY ====================

  async saveTrade(trade: Trade & { executedAt?: number; pnl?: number }): Promise<void> {
    if (!this.userId) return;
    
    const tradeRef = doc(db, `users/${this.userId}/trades`, trade.id);
    await setDoc(tradeRef, {
      ...trade,
      createdAt: serverTimestamp(),
    });
  }

  async getTrades(symbolFilter?: string, limitCount: number = 100): Promise<Trade[]> {
    if (!this.userId) return [];

    const tradesRef = collection(db, `users/${this.userId}/trades`);
    let q = query(tradesRef, orderBy('timestamp', 'desc'), limit(limitCount));
    
    if (symbolFilter) {
      q = query(tradesRef, where('symbol', '==', symbolFilter), orderBy('timestamp', 'desc'), limit(limitCount));
    }
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as Trade);
  }

  // ==================== FAVORITES ====================

  async saveFavorite(symbol: string): Promise<void> {
    if (!this.userId) return;
    
    const favoriteRef = doc(db, `users/${this.userId}/favorites`, symbol);
    await setDoc(favoriteRef, {
      symbol,
      addedAt: serverTimestamp(),
    });
  }

  async removeFavorite(symbol: string): Promise<void> {
    if (!this.userId) return;
    
    const favoriteRef = doc(db, `users/${this.userId}/favorites`, symbol);
    await deleteDoc(favoriteRef);
  }

  async getFavorites(): Promise<string[]> {
    if (!this.userId) return [];

    const favoritesRef = collection(db, `users/${this.userId}/favorites`);
    const snapshot = await getDocs(favoritesRef);
    
    return snapshot.docs.map(doc => doc.data().symbol as string);
  }

  subscribeToFavorites(callback: (favorites: string[]) => void): () => void {
    if (!this.userId) return () => {};

    const favoritesRef = collection(db, `users/${this.userId}/favorites`);
    
    return onSnapshot(favoritesRef, (snapshot) => {
      const favorites = snapshot.docs.map(doc => doc.data().symbol as string);
      callback(favorites);
    });
  }

  // ==================== SETTINGS ====================

  async saveSettings(settings: Record<string, any>): Promise<void> {
    if (!this.userId) return;
    
    const settingsRef = doc(db, `users/${this.userId}/settings`, 'preferences');
    await setDoc(settingsRef, {
      ...settings,
      updatedAt: serverTimestamp(),
    });
  }

  async getSettings(): Promise<Record<string, any>> {
    if (!this.userId) return {};

    const settingsRef = doc(db, `users/${this.userId}/settings`, 'preferences');
    const snapshot = await getDoc(settingsRef);
    
    if (!snapshot.exists()) return {};
    
    return snapshot.data();
  }

  // ==================== ALERTS ====================

  async saveAlert(alert: any): Promise<void> {
    if (!this.userId) return;
    
    const alertRef = doc(db, `users/${this.userId}/alerts`, alert.id);
    await setDoc(alertRef, {
      ...alert,
      createdAt: serverTimestamp(),
    });
  }

  async deleteAlert(alertId: string): Promise<void> {
    if (!this.userId) return;
    
    const alertRef = doc(db, `users/${this.userId}/alerts`, alertId);
    await deleteDoc(alertRef);
  }

  async getAlerts(): Promise<any[]> {
    if (!this.userId) return [];

    const alertsRef = collection(db, `users/${this.userId}/alerts`);
    const snapshot = await getDocs(alertsRef);
    
    return snapshot.docs.map(doc => doc.data());
  }

  subscribeToAlerts(callback: (alerts: any[]) => void): () => void {
    if (!this.userId) return () => {};

    const alertsRef = collection(db, `users/${this.userId}/alerts`);
    
    return onSnapshot(alertsRef, (snapshot) => {
      const alerts = snapshot.docs.map(doc => doc.data());
      callback(alerts);
    });
  }

  // ==================== INITIALIZATION ====================

  async initializeUserData(): Promise<void> {
    if (!this.userId) return;

    // Check if user document exists
    const userRef = doc(db, 'users', this.userId);
    const userDoc = await getDoc(userRef);
    
    if (!userDoc.exists()) {
      // Create initial user document
      await setDoc(userRef, {
        createdAt: serverTimestamp(),
        totalTrades: 0,
        totalPnL: 0,
      });
      
      // Initialize with default balances
      const defaultBalances: Balance[] = [
        { currency: 'USDT', available: 10000, locked: 0, total: 10000 },
        { currency: 'BTC', available: 0, locked: 0, total: 0 },
        { currency: 'ETH', available: 0, locked: 0, total: 0 },
      ];
      
      await this.saveBalances(defaultBalances);
    }
  }

  // ==================== BATCH OPERATIONS ====================

  async batchUpdate(operations: Array<{ type: 'order' | 'position' | 'balance', data: any }>): Promise<void> {
    if (!this.userId) return;

    const batch = writeBatch(db);
    
    operations.forEach(op => {
      if (op.type === 'order') {
        const orderRef = doc(db, `users/${this.userId}/orders`, op.data.id);
        batch.set(orderRef, { ...op.data, updatedAt: serverTimestamp() });
      } else if (op.type === 'position') {
        const positionId = `${op.data.symbol}-${op.data.side}`;
        const positionRef = doc(db, `users/${this.userId}/positions`, positionId);
        batch.set(positionRef, { ...op.data, updatedAt: serverTimestamp() });
      }
    });
    
    await batch.commit();
  }
}

export const firestoreService = new FirestoreService();

