import { useState } from "react";
import { FlatList, SafeAreaView, StyleSheet, View } from "react-native";

import Header from "../components/Header";
import Post from "../components/Post";
import Stories from "../components/Stories";

const initialPosts = [
  {
    id: "1",
    user: { name: "maria", avatar: require("../assets/story.jpg") }, 
    image: require("../assets/cafédamanha.jpg"), 
    caption: "Aquele café da manhã perfeito! ☕️",
    likes: 128,
    comments: [{ id: "c1", user: "joao", text: "Top!" }],
  },
  { 
    id: "2",
    user: { name: "bruno", avatar: require("../assets/story.jpg") }, 
    image: "https://picsum.photos/seed/p2/800/600",
    caption: "Café da manhã!",
    likes: 54,
    comments: [],
  }, 
  { 
    id: "3",
    user: { name: "ana", avatar: require("../assets/story.jpg") }, 
    image: require("../assets/feed.jpg"), 
    caption: "Manhã de estudos com um café delicioso!",
    likes: 210,
    comments: [{ id: "c3", user: "bia", text: "Que lugar lindo!" }],
  },
];

export default function HomeScreen() {
  const [posts, setPosts] = useState(initialPosts);

  function handleAddLike(id) {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  }

  function handleAddComment(id, text) {
    if (!text) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, comments: [...p.comments, { id: Date.now(), user: "you", text }] }
          : p
      )
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Header />
        
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Post
              post={item}
              onLike={() => handleAddLike(item.id)}
              onAddComment={(t) => handleAddComment(item.id, t)}
            />
          )}
          ListHeaderComponent={<Stories />} 
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },
});