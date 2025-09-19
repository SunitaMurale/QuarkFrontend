// app/(app)/profile.js
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Protected from '../(app)/_protected';
import api from '../../src/api/api';

export default function Profile(){
  const [user, setUser] = useState(null);
  useEffect(()=>{ load(); }, []);
  async function load(){
    const token = await SecureStore.getItemAsync('token');
    try {
      const res = await api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
      setUser(res.data);
    } catch (e) { console.log(e); }
  }
  return (
    <Protected>
      <View style={styles.container}>
        {user ? (
          <>
            <Text style={styles.name}>{user.name || user.username}</Text>
            <Text>Email: {user.email}</Text>
          </>
        ) : <Text>Loading...</Text>}
      </View>
    </Protected>
  );
}
const styles = StyleSheet.create({ container:{flex:1,alignItems:'center',justifyContent:'center'}, name:{fontSize:22,fontWeight:'600',marginBottom:8} });
