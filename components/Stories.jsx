import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const dummy = [
  { id: 1, user: "ana", avatar: require("../assets/story.jpg") },
  { id: 2, user: "bruno", avatar: require("../assets/bruno.jpg") },
  { id: 3, user: "carla", avatar: require("../assets/carla.jpg") },
  { id: 4, user: "diego", avatar: require("../assets/diego.jpg") },
];

export default function Stories() {
  return (
    <View style={styles.storiesWrapper}>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {dummy.map((s) => (
          <View key={s.id} style={styles.story}>
            <Image source={s.avatar} style={styles.storyAvatar} />
            <Text style={styles.storyUser}>{s.user}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  storiesWrapper: {
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#dbdbdb",
    paddingVertical: 10,
    paddingLeft: 10,
    marginBottom: 10,
  },
  story: {
    alignItems: "center",
    marginRight: 15,
  },
  storyAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: "#e6683c",
  },
  storyUser: {
    fontSize: 12,
  },
});