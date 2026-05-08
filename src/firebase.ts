// Local Mock for Firebase since setup was declined
// This ensures the app remains functional for demo/prototype purposes

const STORAGE_KEY = 'intefa_mock_user';

export const auth: any = {
  currentUser: JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'),
  onAuthStateChanged: (callback: (user: any) => void) => {
    // Initial check
    const user = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    callback(user);
    
    // Listen for changes (custom event)
    const listener = () => {
      callback(JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'));
    };
    window.addEventListener('auth_state_changed', listener);
    return () => window.removeEventListener('auth_state_changed', listener);
  },
  signInWithGoogle: async () => {
    // Mock Google Sign In
    const mockUser = {
      uid: 'local-user-' + Math.random().toString(36).substr(2, 9),
      email: 'farmer@example.com',
      displayName: 'স্থানীয় কৃষক (Local Farmer)',
      photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lucky',
      emailVerified: true
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    
    // Sync with local backend
    try {
      await fetch('/api/auth/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: mockUser.uid, email: mockUser.email })
      });
    } catch (e) { console.error("Sync failed", e); }

    window.dispatchEvent(new Event('auth_state_changed'));
    return { user: mockUser };
  },
  signOut: async () => {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('auth_state_changed'));
  }
};

export const db: any = {
  // Mock Firestore-like interface or pointers to Express API
  _api: '/api'
};

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  console.error(`Local Data Error [${operationType}] at [${path}]:`, error);
}

// Helper to bridge components to Express API
export const localApi = {
  getMarketPrices: async () => {
    const res = await fetch('/api/market-prices');
    return res.json();
  },
  scanQr: async (qrId: string, batchNumber: string, userId: string, points: number) => {
    const res = await fetch('/api/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qrId, batchNumber, userId, points })
    });
    return res.json();
  },
  getUserData: async (userId: string) => {
    const res = await fetch(`/api/users/${userId}`);
    return res.json();
  }
};
