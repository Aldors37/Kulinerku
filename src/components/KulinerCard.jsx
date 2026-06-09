import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function KulinerCard({ nama, gambar, deskripsi }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: gambar }} style={styles.image} />
      <Text style={styles.title}>{nama}</Text>
      <Text style={styles.desc}>{deskripsi}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
    elevation: 3, // shadow Android
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 15,
  },
  title: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "700",
  },
  desc: {
    marginTop: 4,
    fontSize: 14,
    color: "#555",
  },
});
