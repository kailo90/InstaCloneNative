import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Dimensions,
    Image,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

const screenWidth = Dimensions.get("window").width;

export default function Post({ post, onLike, onAddComment }) {
  const [text, setText] = useState("");

  return (
    <View style={styles.postCard}>
      {/* 1. HEADER DO POST (Avatar + Nome) */}
      <View style={styles.postHeader}>
        <Image source={post.user.avatar} style={styles.postAvatar} />
        <Text style={styles.postUser}>{post.user.name}</Text>
      </View>

      {/* 2. IMAGEM PRINCIPAL DO POST  */}
      <Image
        source={typeof post.image === 'string' ? { uri: post.image } : post.image}
        style={styles.postImage}
      />

      {/* 3. AÇÕES (Like + Contagem) */}
      <View style={styles.postActions}>
        <Pressable onPress={onLike} style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1.0 })}>
          <Ionicons name="heart-outline" size={28} color="black" />
        </Pressable>
        <Text style={styles.likes}>{post.likes} curtidas</Text>
      </View>

      {/* 4. LEGENDA */}
      <View style={styles.postCaption}>
        <Text>
          <Text style={styles.postUser}>{post.user.name}</Text> {post.caption}
        </Text>
      </View>

      {/* 5. LISTA DE COMENTÁRIOS */}
      <View style={styles.postComments}>
        {post.comments.map((c) => (
          <Text key={c.id}>
            <Text style={styles.postUser}>{c.user}</Text> {c.text}
          </Text>
        ))}
      </View>

      {/* 6. CAMPO PARA ADICIONAR COMENTÁRIO */}
      <View style={styles.postAddComment}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Comentar..."
          style={styles.commentInput}
        />
        <Pressable
          onPress={() => {
            onAddComment(text);
            setText("");
          }}
        >
          <Text style={styles.postButton}>Postar</Text>
        </Pressable>
      </View>
    </View>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  postCard: {
    backgroundColor: "white",
    marginBottom: 15,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  postAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  postUser: {
    fontWeight: "bold",
  },
  postImage: {
    width: screenWidth,
    height: screenWidth,
  },
  postActions: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  likes: {
    fontWeight: "600",
    marginLeft: 10,
  },
  postCaption: {
    paddingHorizontal: 12,
    paddingBottom: 5,
  },
  postComments: {
    paddingHorizontal: 12,
    paddingBottom: 10,
    gap: 2,
  },
  postAddComment: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#efefef",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  commentInput: {
    flex: 1,
  },
  postButton: {
    color: "#0095f6",
    fontWeight: "600",
  },
});