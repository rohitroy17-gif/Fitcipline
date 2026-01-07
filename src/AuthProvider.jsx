import { createContext, useContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

import { auth } from "./firebase.config";

/* CONTEXT */
const AuthContext = createContext(null);

/* PROVIDER */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* GOOGLE PROVIDER */
  const googleProvider = new GoogleAuthProvider();

  /* GOOGLE LOGIN */
  const googleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      return result;
    } catch (error) {
      console.error("Google Login Error:", error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /* LOGOUT */
  const logout = async () => {
    setLoading(true);
    await signOut(auth);
    setUser(null);
    setLoading(false);
  };

  /* UPDATE PROFILE */
  const updateUserProfile = async (name, photoURL) => {
    if (!auth.currentUser) {
      throw new Error("No user logged in");
    }
    await updateProfile(auth.currentUser, {
      displayName: name,
      photoURL,
    });
    setUser({ ...auth.currentUser });
  };

  /* AUTH STATE OBSERVER */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  /* CONTEXT VALUE */
  const authInfo = {
    user,
    loading,
    googleLogin,
    logout,
    updateUserProfile,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

/* HOOKS */
export const useAuth = () => useContext(AuthContext);
export const useAuthContext = () => useContext(AuthContext);
