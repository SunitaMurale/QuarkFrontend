import axios from 'axios';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useState } from 'react';
import { Button, TextInput, View } from 'react-native';
import Protected from '../(app)/_protected';

export default function CreatePost(){
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [linkedPostId, setLinkedPostId] = useState('');
  const router = useRouter();

  async function create(){
    const token = await SecureStore.getItemAsync('token');
    try {
      await axios.post('/api/posts', { title, content, linkedPost: linkedPostId || null }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      router.replace('/(app)/home');
    } catch (err) { alert('Error'); }
  }

  return (
    <Protected>
      <View style={{padding:16}}>
        <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={{borderWidth:1,padding:8}} />
        <TextInput placeholder="Content" value={content} onChangeText={setContent} style={{borderWidth:1,padding:8,marginTop:8}} />
        <TextInput placeholder="Linked Post ID (optional)" value={linkedPostId} onChangeText={setLinkedPostId} style={{borderWidth:1,padding:8,marginTop:8}} />
        <Button title="Create" onPress={create} />
      </View>
    </Protected>
  );
}
