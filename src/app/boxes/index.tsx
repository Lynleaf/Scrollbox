import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from "react";
import { Button, FlatList, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';


type Clip = {
  id: string;
  title: string;
  url: string;
};

type Box = {
  id: string;
  name: string;
  image?: string;
  clipCount: number;
};

export default function HomeScreen() {
  const [posts, setPosts] = useState<Clip[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [imageInput, setImageInput] = useState("");

  const testBoxes: Box[] = [
  {
    id: "cats",
    name: "Cats",
    clipCount: 23,
  },
  {
    id: "vacation",
    name: "Vacation",
    clipCount: 8,
  },
];

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    if (loading) return;
    setLoading(true);

    const newPosts = Array.from({ length: 10 }, (_, i) => ({
      id: `page${page}-item${i}`,
      title: `Source ${(page-1) * 10 + i}`,
      url: `https://picsum.photos/600/400?random=${page * 10 + i}`, //generate unique random 600 x 400 pics
    }));

    setPosts((prev) => [...prev, ...newPosts]);
    setPage((p) => p + 1);

    setLoading(false);
  }

  const renderPost = ({ item }: { item: Clip }) => {
  return (
      <View style={styles.post}>
        <Text>{item.title}</Text>
        <Image
        source={{ uri: item.url }}
        style={styles.image}
        contentFit="cover" //built-in caching, better optimized
      />
      </View>
    );
  };

  function addUserPost() {
    if (!imageInput) return;

    const newPost: Clip = {
      id: Date.now().toString(),
      title: "User Post",
      url: imageInput,
    };

    setPosts((prev) => [newPost, ...prev]);
    setImageInput("");
  }

  const renderBox = ({ item }: { item: Box }) => (
    <TouchableOpacity
      style={styles.boxCard}
      onPress={() => router.push(`/boxes/${item.id}`)}
      
    >
      <Text style={styles.title}>{item.name}</Text>
      <Text>{item.clipCount} clips</Text>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <TextInput
        placeholder="Enter image URL..."
        value={imageInput}
        onChangeText={setImageInput}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 8,
        }}
      />
      <View style={styles.editButton}>
        <Button title="Add Post" onPress={addUserPost} />
      </View>
      <FlatList
        data={testBoxes}
        numColumns={2}
        renderItem={renderBox}
        keyExtractor={(item) => item.id}
      />
      {/*
      <FlatList
        style = {styles.container}
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        onEndReached={loadPosts}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loading ? <ActivityIndicator /> : null}
      />*/}

      {Platform.OS === 'web' && <WebBadge />}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  post: {
    padding: 20
  },
  title: {
  fontSize: 18,
  fontWeight: "600",
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 12,
  },
  editButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    zIndex: 10,
  },
  boxCard:{
    flex: 1,
    margin: 8,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#222",
    alignItems: "center",
  }
});
