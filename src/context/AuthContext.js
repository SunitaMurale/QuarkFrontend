// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import api from '../api/api';

export const AuthContext = createContext();

export function AuthProvider({ children }){
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadUser(){
    const token = await SecureStore.getItemAsync('token');
    if (!token) { setLoading(false); return; }
    try {
      const res = await api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
      setUser(res.data);
    } catch(e) { await SecureStore.deleteItemAsync('token'); }
    setLoading(false);
  }

  useEffect(()=>{ loadUser(); }, []);

  return <AuthContext.Provider value={{ user, setUser, loading }}>{children}</AuthContext.Provider>;
}
