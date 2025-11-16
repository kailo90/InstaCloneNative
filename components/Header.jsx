import { Ionicons } from "@expo/vector-icons";
import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>
      {/* Container para o logo e o texto */}
      <View style={styles.brandContainer}>
        <Image
          source={require("../assets/instacolne.jpg")}
          style={styles.logo}
          resizeMode="contain" 
        />
        <Text style={styles.brand}>InstaClone</Text>
      </View>

      <TextInput style={styles.search} placeholder="Pesquisar" />

      <View style={styles.actions}>
        <Pressable>
          <Ionicons name="add-circle-outline" size={28} color="black" />
        </Pressable>
        <Pressable>
          <Ionicons name="chatbubble-outline" size={28} color="black" />
        </Pressable>
        <Pressable>
          <Ionicons name="heart-outline" size={28} color="black" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#dbdbdb",
  },
  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logo: {
    width: 30,
    height: 30,
  },
  brand: {
    fontSize: 24,
    fontWeight: "bold",
  },
  search: {
    borderWidth: 1,
    borderColor: "#dbdbdb",
    backgroundColor: "#efefef",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    width: "40%",
  },
  actions: {
    flexDirection: "row",
    gap: 15,
  },
});