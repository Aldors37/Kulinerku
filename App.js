import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// IMPORT DATA & COMPONENT
import kulinerData from "./src/data/kuliner";
import KulinerCard from "./src/components/KulinerCard";

export default function App() {
  // STATE
  const [search, setSearch] = useState("");

  // FILTER
  const filteredData = kulinerData.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>KulinerKu</Text>

      {/* GRID */}
      <View style={styles.grid}>
        <View style={styles.box}>
          <Text>Makanan</Text>
        </View>
        <View style={styles.box}>
          <Text>Minuman</Text>
        </View>
        <View style={styles.box}>
          <Text>Terpopuler</Text>
        </View>
        <View style={styles.box}>
          <Text>Favorit</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Menu Rekomendasi</Text>

      {/* SEARCH */}
      <TextInput
        placeholder="Cari makanan..."
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      {/* FLATLIST */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <KulinerCard
            nama={item.nama}
            gambar={item.gambar}
            deskripsi={item.deskripsi}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },

  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#d35400",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  box: {
    width: "48%",
    height: 80,
    backgroundColor: "#ffe5d0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },

  search: {
    borderWidth: 1,
    borderRadius: 15,
    padding: 10,
    marginBottom: 10,
  },
});
