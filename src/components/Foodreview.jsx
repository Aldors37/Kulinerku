import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function KulinerTracker() {
  const [namaMakanan, setNamaMakanan] = useState("");
  const [review, setReview] = useState("");

  const handleSave = () => {
    console.log("Makanan:", namaMakanan);
    console.log("Review:", review);

    // reset input
    setNamaMakanan("");
    setReview("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tambah Catatan Kuliner 🍜</Text>

      {/* INPUT NAMA MAKANAN */}
      <TextInput
        placeholder="Nama makanan..."
        style={styles.input}
        value={namaMakanan}
        onChangeText={setNamaMakanan}
      />

      {/* INPUT REVIEW */}
      <TextInput
        placeholder="Bagaimana rasanya? Enak? Pedas?"
        style={[styles.input, { height: 100 }]}
        multiline
        value={review}
        onChangeText={setReview}
      />

      {/* BUTTON */}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Simpan Kuliner</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#d35400",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff8f2",
  },

  button: {
    backgroundColor: "#e67e22",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});