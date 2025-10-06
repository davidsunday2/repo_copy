import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  signInWithPopup, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from '../firebase/config';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Sign up with email and password
  async function signup(email, password, additionalInfo = {}) {
    try {
      setError('');
      
      // Check if Firebase is properly configured
      if (process.env.REACT_APP_FIREBASE_API_KEY === 'your-api-key-here' || 
          !process.env.REACT_APP_FIREBASE_API_KEY ||
          process.env.REACT_APP_FIREBASE_API_KEY === 'demo-api-key') {
        // Demo mode - simulate successful signup
        const demoUser = {
          uid: `demo-user-${Date.now()}`,
          email: email,
          displayName: `${additionalInfo.firstName || ''} ${additionalInfo.lastName || ''}`.trim(),
          photoURL: null
        };
        
        // Simulate signup success
        setCurrentUser(demoUser);
        return { user: demoUser };
      }
      
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update the user profile with additional info
      if (additionalInfo.firstName || additionalInfo.lastName) {
        await updateProfile(result.user, {
          displayName: `${additionalInfo.firstName || ''} ${additionalInfo.lastName || ''}`.trim()
        });
      }

      // Save additional user info to Firestore
      await setDoc(doc(db, 'users', result.user.uid), {
        email: email,
        firstName: additionalInfo.firstName || '',
        lastName: additionalInfo.lastName || '',
        institution: additionalInfo.institution || '',
        department: additionalInfo.department || '',
        createdAt: new Date().toISOString(),
        authProvider: 'email'
      });

      return result;
    } catch (error) {
      if (error.code === 'auth/api-key-not-valid') {
        setError('Firebase not configured. Please set up Firebase or use demo mode.');
      } else {
        setError(error.message);
      }
      throw error;
    }
  }

  // Login with email and password
  async function login(email, password) {
    try {
      setError('');
      return await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }

  // Login with Google
  async function loginWithGoogle() {
    try {
      setError('');
      
      // Check if Firebase is properly configured
      if (process.env.REACT_APP_FIREBASE_API_KEY === 'your-api-key-here' || 
          !process.env.REACT_APP_FIREBASE_API_KEY ||
          process.env.REACT_APP_FIREBASE_API_KEY === 'demo-api-key') {
        // Demo mode - simulate successful login
        const demoUser = {
          uid: 'demo-user-123',
          email: 'demo@university.edu',
          displayName: 'Demo User',
          photoURL: null
        };
        
        // Simulate login success
        setCurrentUser(demoUser);
        return { user: demoUser };
      }
      
      const result = await signInWithPopup(auth, googleProvider);
      
      // Check if this is a new user
      const userDoc = await getDoc(doc(db, 'users', result.user.uid));
      
      if (!userDoc.exists()) {
        // New user - save their info to Firestore
        await setDoc(doc(db, 'users', result.user.uid), {
          email: result.user.email,
          firstName: result.user.displayName?.split(' ')[0] || '',
          lastName: result.user.displayName?.split(' ').slice(1).join(' ') || '',
          institution: '', // They can fill this in later
          department: '', // They can fill this in later
          createdAt: new Date().toISOString(),
          authProvider: 'google',
          photoURL: result.user.photoURL
        });
      }

      return result;
    } catch (error) {
      if (error.code === 'auth/popup-closed-by-user') {
        setError('Sign-in popup was closed. Please try again.');
      } else if (error.code === 'auth/popup-blocked') {
        setError('Sign-in popup was blocked. Please allow popups and try again.');
      } else if (error.code === 'auth/api-key-not-valid') {
        setError('Firebase not configured. Please set up Firebase or use demo mode.');
      } else {
        setError('Failed to sign in with Google. Please try again.');
      }
      console.error('Google sign-in error:', error);
      throw error;
    }
  }

  // Logout
  function logout() {
    setError('');
    return signOut(auth);
  }

  // Get user profile data
  async function getUserProfile(uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid || currentUser?.uid));
      return userDoc.exists() ? userDoc.data() : null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }

  // Update user profile
  async function updateUserProfile(updates) {
    try {
      if (!currentUser) throw new Error('No user logged in');
      
      await setDoc(doc(db, 'users', currentUser.uid), {
        ...updates,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      
      return true;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    signup,
    login,
    loginWithGoogle,
    logout,
    getUserProfile,
    updateUserProfile,
    error,
    setError
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
