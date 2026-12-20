import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadData, saveData, removeData } from '../services/storage';
import { registerUser, loginUser } from '../services/auth';

const SESSION_KEY = 'session';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const saved = await loadData(SESSION_KEY, null);
      setUser(saved);
      setLoading(false);
    }
    restoreSession();
  }, []);

  async function signUp(fullName, email, password) {
    const newUser = await registerUser(fullName, email, password);
    await saveData(SESSION_KEY, newUser);
    setUser(newUser);
  }

  async function signIn(email, password) {
    const loggedUser = await loginUser(email, password);
    await saveData(SESSION_KEY, loggedUser);
    setUser(loggedUser);
  }

  async function signOut() {
    await removeData(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}