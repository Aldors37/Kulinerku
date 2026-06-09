import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const data = [
  { id: "1", name: "Nasi Goreng", category: "Makanan Berat", desc: "Favorit malam hari" },
  { id: "2", name: "Es Teh", category: "Minuman", desc: "Segar dan murah" },
  { id: "3", name: "Bakso", category: "Makanan Berat", desc: "Cocok saat hujan" },
];

// 🎨 warna berdasarkan kategori
const getCategoryColor = (category) => {
  if (category === "Makanan Berat") return "#FF7043";
  if (category === "Minuman") return "#29B6F6";
  return "#66BB6A";
};

export default function History() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Riwayat Kuliner</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>

            {/* Badge kategori */}
            <View
              style={[
                styles.badge,
                { backgroundColor: getCategoryColor(item.category) },
              ]}
            >
              <Text style={styles.badgeText}>{item.category}</Text>
            </View>

            {/* Nama makanan */}
            <Text style={styles.name}>{item.name}</Text>

            {/* Deskripsi */}
            <Text style={styles.desc}>{item.desc}</Text>

          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f7f9fc",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,

    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 8,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  desc: {
    fontSize: 14,
    color: "#555",
  },
});