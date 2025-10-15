import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { useToastStore } from './useToastStore';
import { firestoreService } from '../services/firestoreService';

interface AuthState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  signUp: (email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,
      initialized: false,

      signUp: async (email: string, password: string) => {
        set({ loading: true });
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          set({ user: userCredential.user, loading: false });
          
          // Initialize Firestore for new user
          firestoreService.setUserId(userCredential.user.uid);
          await firestoreService.initializeUserData();
          
          useToastStore.getState().addToast({
            type: 'success',
            title: 'Account Created',
            message: 'Welcome to CryptoX! Your account has been created successfully.',
          });
        } catch (error: any) {
          set({ loading: false });
          
          let errorMessage = 'Failed to create account';
          if (error.code === 'auth/email-already-in-use') {
            errorMessage = 'Email already in use';
          } else if (error.code === 'auth/weak-password') {
            errorMessage = 'Password should be at least 6 characters';
          } else if (error.code === 'auth/invalid-email') {
            errorMessage = 'Invalid email address';
          }
          
          useToastStore.getState().addToast({
            type: 'error',
            title: 'Sign Up Failed',
            message: errorMessage,
          });
          throw error;
        }
      },

      signIn: async (email: string, password: string) => {
        set({ loading: true });
        try {
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          set({ user: userCredential.user, loading: false });
          
          // Set Firestore userId
          firestoreService.setUserId(userCredential.user.uid);
          
          useToastStore.getState().addToast({
            type: 'success',
            title: 'Welcome Back!',
            message: 'You have successfully logged in.',
          });
        } catch (error: any) {
          set({ loading: false });
          
          let errorMessage = 'Failed to sign in';
          if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
            errorMessage = 'Invalid email or password';
          } else if (error.code === 'auth/invalid-email') {
            errorMessage = 'Invalid email address';
          } else if (error.code === 'auth/too-many-requests') {
            errorMessage = 'Too many attempts. Please try again later';
          }
          
          useToastStore.getState().addToast({
            type: 'error',
            title: 'Sign In Failed',
            message: errorMessage,
          });
          throw error;
        }
      },

      signInWithGoogle: async () => {
        set({ loading: true });
        try {
          const provider = new GoogleAuthProvider();
          const userCredential = await signInWithPopup(auth, provider);
          set({ user: userCredential.user, loading: false });
          
          // Set Firestore userId and initialize if new user
          firestoreService.setUserId(userCredential.user.uid);
          await firestoreService.initializeUserData();
          
          useToastStore.getState().addToast({
            type: 'success',
            title: 'Welcome!',
            message: 'You have successfully signed in with Google.',
          });
        } catch (error: any) {
          set({ loading: false });
          
          let errorMessage = 'Failed to sign in with Google';
          if (error.code === 'auth/popup-closed-by-user') {
            errorMessage = 'Sign in cancelled';
          } else if (error.code === 'auth/popup-blocked') {
            errorMessage = 'Popup blocked. Please allow popups for this site';
          }
          
          useToastStore.getState().addToast({
            type: 'error',
            title: 'Sign In Failed',
            message: errorMessage,
          });
          throw error;
        }
      },

      signOut: async () => {
        set({ loading: true });
        try {
          await firebaseSignOut(auth);
          set({ user: null, loading: false });
          
          // Clear Firestore userId
          firestoreService.setUserId(null);
          
          useToastStore.getState().addToast({
            type: 'info',
            title: 'Signed Out',
            message: 'You have been successfully signed out.',
          });
        } catch (error) {
          set({ loading: false });
          useToastStore.getState().addToast({
            type: 'error',
            title: 'Sign Out Failed',
            message: 'Failed to sign out. Please try again.',
          });
          throw error;
        }
      },

      setUser: (user) => set({ user }),
      setLoading: (loading) => set({ loading }),
      setInitialized: (initialized) => set({ initialized }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
);

// Set up auth state listener
onAuthStateChanged(auth, (user) => {
  useAuthStore.getState().setUser(user);
  
  // Set Firestore userId when auth state changes
  if (user) {
    firestoreService.setUserId(user.uid);
  } else {
    firestoreService.setUserId(null);
  }
  
  if (!useAuthStore.getState().initialized) {
    useAuthStore.getState().setInitialized(true);
  }
});

