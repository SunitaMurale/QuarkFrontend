// app/_protected.js
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function Protected({ children }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(()=>{
    (async ()=>{
      const token = await SecureStore.getItemAsync('token'); 
      if(!token) {
        router.replace('/(auth)/login');
      } else {
        setChecking(false);
      }
    })();
  },[]);

  if (checking) return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator /></View>;
  return children;
}
