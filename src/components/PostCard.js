// src/components/PostCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function PostCard({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text numberOfLines={2} style={styles.content}>{item.content}</Text>
      <View style={styles.meta}>
        <Text>Likes: {item.likes || 0}</Text>
        <Text>Comments: {(item.comments && item.comments.length) || 0}</Text>
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card:{padding:12,borderBottomWidth:1,borderColor:'#eee'},
  title:{fontSize:16,fontWeight:'600'},
  content:{color:'#444',marginTop:6},
  meta:{flexDirection:'row',justifyContent:'space-between',marginTop:8}
});
