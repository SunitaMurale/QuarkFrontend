// app/(app)/home.js
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Protected from '../(app)/_protected';
import api from '../../src/api/api';
import PostCard from '../../src/components/PostCard';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      const res = await api.get('/posts');
      console.log("API Response:", res.data);
      if (Array.isArray(res.data)) {
        setPosts(res.data);
      } else {
        setPosts([]);
      }
    } catch (e) {
      console.log("Error fetching posts:", e.message);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Protected>
      <View style={{ flex: 1 }}>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#007bff" />
          </View>
        ) : posts.length === 0 ? (
          <View style={styles.center}>
            <Text style={styles.noPostText}>No posts available</Text>
          </View>
        ) : (
          <FlatList
            data={posts}
            keyExtractor={(item, index) => (item?._id ? item._id : index.toString())}
            renderItem={({ item }) => (
              <PostCard
                item={item}
                onPress={() => router.push(`/(app)/post/${item._id}`)}
              />
            )}
          />
        )}

        <TouchableOpacity
          style={styles.fab}
          onPress={() => router.push('/(app)/create-post')}
        >
          <Text style={{ color: '#fff', fontSize: 24 }}>+</Text>
        </TouchableOpacity>
      </View>
    </Protected>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#007bff',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noPostText: {
    fontSize: 16,
    color: '#666',
  },
});
