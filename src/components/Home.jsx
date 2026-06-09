import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Animated,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

// IMPORT
import kulinerkuData from "../data/kuliner";
import KulinerkuCard from "../components/KulinerCard";

export default function Home() {
  const [search, setSearch] = useState("");

  // ANIMATION
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerY = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -80],
    extrapolate: "clamp",
  });

  const filteredData = kulinerkuData.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <Animated.View
        style={[
          styles.headerContainer,
          {
            transform: [{ translateY: headerY }],
          },
        ]}
      >
        <Text style={styles.header}>Kulinerku</Text>
      </Animated.View>

      <Animated.FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}

        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}

        contentContainerStyle={{
          paddingTop: 100,
          paddingBottom: 20,
        }}

        ListHeaderComponent={
          <>
            <View style={styles.grid}>
              <View style={styles.box}>
                <Text style={styles.boxText}>Makanan</Text>
              </View>

              <View style={styles.box}>
                <Text style={styles.boxText}>Minuman</Text>
              </View>

              <View style={styles.box}>
                <Text style={styles.boxText}>Dessert</Text>
              </View>

              <View style={styles.box}>
                <Text style={styles.boxText}>Favorit</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>
              Rekomendasi Kuliner Hari Ini
            </Text>

            <TextInput
              placeholder="Cari makanan favorit..."
              placeholderTextColor="#999"
              style={styles.search}
              value={search}
              onChangeText={setSearch}
            />
          </>
        }

        renderItem={({ item }) => (
          <KulinerkuCard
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
    paddingHorizontal: 16,
    backgroundColor: "#FFF8F0",
  },

  // HEADER
  headerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFF8F0",
    zIndex: 1000,
    padding: 16,
  },

  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#E67E22",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  box: {
    width: "48%",
    height: 90,
    backgroundColor: "#FFD9B3",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderRadius: 18,
    elevation: 3,
  },

  boxText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#5D4037",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 12,
    color: "#5D4037",
  },

  search: {
    borderWidth: 1,
    borderColor: "#E0B27F",
    borderRadius: 15,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
});