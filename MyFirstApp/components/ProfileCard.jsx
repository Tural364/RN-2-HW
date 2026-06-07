import { View, Text, Image, StyleSheet, Button } from "react-native";
import { useState } from "react";

export default function ProfileCard({ name, role, avatar }) {
  const [selected, setSelected] = useState(false);

  return (
    <View style={selected ? styles.selected : styles.container}>
      <Image source={{ uri: avatar }} style={styles.avatar} />
      <View>
        <Text style={styles.text}>Имя: {name}</Text>
        <Text style={styles.text}>Профессия: {role}</Text>
        <Button title={selected ? "✓ Выбрано" : "Выбрать"}  onPress={() => setSelected(!selected)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
    gap: 15,
    borderWidth: 2,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
  },
  selected: {
    flexDirection: "row",
    padding: 10,
    gap:15,
    borderWidth: 2,
    borderColor: "#4CAF50",
    backgroundColor: "#E8F5E9",
    borderRadius: 10,
    elevation: 3,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
  },
  text: {
    backgroundColor: "#000",
    color: "#fff",
    borderRadius: 5,
    fontSize: 15,
    padding: 2,
    marginBottom: 4,
  },
});