import React, { useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { useRouter } from 'expo-router';

export default function Logout(){
  const router = useRouter();
  useEffect(()=>{
    (async ()=>{
      await SecureStore.deleteItemAsync('token');
      router.replace('/(auth)/login');
    })();
  },[]);
  return null;
}
