import axios from 'axios';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Protected from '../_protected';

export default function PostView() {
  const { id } = useLocalSearchParams();
  const [post, setPost] = useState(null);
  const [commentText, setCommentText] = useState('');
  const router = useRouter();

  useEffect(()=>{ fetchPost(); }, [id]);

  async function fetchPost(){
    const res = await axios.get(`http://localhost:4000/api/posts/${id}`);
    setPost(res.data);
  }

  async function toggleLike(){
    const token = await SecureStore.getItemAsync('token');
    const res = await axios.post(`http://localhost:4000/api/posts/${id}/like`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    // refresh
    fetchPost();
  }

  async function addComment(){
    const token = await SecureStore.getItemAsync('token');
    await axios.post(`http://localhost:4000/api/posts/${id}/comment`, { text: commentText }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCommentText('');
    fetchPost();
  }

  if(!post) return <View><Text>Loading...</Text></View>;

  return (
    <Protected>
      <View style={{padding:12}}>
        <Text style={{fontSize:20,fontWeight:'bold'}}>{post.title}</Text>
        <Text style={{marginVertical:8}}>{post.content}</Text>
        <Text>Likes: {post.likes}</Text>
        <Button title="Toggle Like" onPress={toggleLike} />

        {/* if post has linkedPost show a button to navigate into it */}
        {post.linkedPost && (
          <TouchableOpacity onPress={()=>router.push(`/ (app)/post/${post.linkedPost._id}`.replace(' ',''))}>
            <Text style={{color:'blue',marginTop:8}}>Open linked post: {post.linkedPost.title}</Text>
          </TouchableOpacity>
        )}

        <View style={{marginTop:16}}>
          <Text>Comments:</Text>
          <FlatList
            data={post.comments}
            keyExtractor={(c)=>c._id}
            renderItem={({item}) => <Text>- {item.author?.username}: {item.text}</Text>}
          />
          <TextInput value={commentText} onChangeText={setCommentText} placeholder="Write a comment..." style={{borderWidth:1,padding:8,marginTop:8}} />
          <Button title="Add Comment" onPress={addComment} />
        </View>
      </View>
    </Protected>
  );
}
