import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../libs/supabase"; // koneksi Supabase

export default function Profile() {
  const [modalVisible, setModalVisible] = useState(false);

  const [namaMakanan, setNamaMakanan] = useState("");
  const [reviewMakanan, setReviewMakanan] = useState("");

  const [reviews, setReviews] = useState([]);
  const [editId, setEditId] = useState(null);

  // GET
  const getReview = async () => {
    const { data, error } = await supabase
      .from("review")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) console.log(error);
    else setReviews(data);
  };

  useEffect(() => {
    getReview();
  }, []);

  // POST
  const tambahReview = async () => {
    const { error } = await supabase
      .from("review")
      .insert([{ nama_makanan: namaMakanan, review_makanan: reviewMakanan }]);

    if (error) console.log(error);
    else {
      Alert.alert("Berhasil", "Review berhasil ditambahkan");
      setNamaMakanan("");
      setReviewMakanan("");
      setModalVisible(false);
      getReview();
    }
  };

  // PUT
  const updateReview = async () => {
    const { error } = await supabase
      .from("review")
      .update({ nama_makanan: namaMakanan, review_makanan: reviewMakanan })
      .eq("id", editId);

    if (error) console.log(error);
    else {
      Alert.alert("Berhasil", "Review berhasil diperbarui");
      setEditId(null);
      setNamaMakanan("");
      setReviewMakanan("");
      setModalVisible(false);
      getReview();
    }
  };

  // DELETE
  const deleteReview = async (id) => {
    const { error } = await supabase
      .from("review")
      .delete()
      .eq("id", id);

    if (error) console.log(error);
    else {
      Alert.alert("Berhasil", "Review berhasil dihapus");
      getReview();
    }
  };

  const editReview = (item) => {
    setEditId(item.id);
    setNamaMakanan(item.nama_makanan);
    setReviewMakanan(item.review_makanan);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* PROFILE */}
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Alrizky Yourbae</Text>
        <Text style={styles.email}>kulinerku@email.com</Text>
      </View>

      {/* STATS */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>25</Text>
          <Text style={styles.statLabel}>Kuliner Dicoba</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>10</Text>
          <Text style={styles.statLabel}>Favorit</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{reviews.length}</Text>
          <Text style={styles.statLabel}>Review</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Riwayat Review Kuliner</Text>

      <ScrollView>
  {reviews.map((item, index) => (
    <View key={item.id || index} style={styles.card}>
      <Text style={styles.cardTitle}>{item.nama_makanan}</Text>
      <Text>{item.review_makanan}</Text>
      <Text style={styles.date}>
        {item.created_at
          ? new Date(item.created_at).toLocaleDateString()
          : ""}
      </Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => editReview(item)}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteReview(item.id)}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  ))}
</ScrollView>
      {/* FLOATING BUTTON */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => {
          setEditId(null);
          setNamaMakanan("");
          setReviewMakanan("");
          setModalVisible(true);
        }}
      >
        <Text style={styles.plusText}>+</Text>
      </TouchableOpacity>

      {/* MODAL */}
      <Modal animationType="fade" transparent={true} visible={modalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>
              {editId ? "Edit Review" : "Tambah Review Kuliner"}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: Nasi Goreng"
              value={namaMakanan}
              onChangeText={setNamaMakanan}
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Bagaimana rasa makanannya?"
              multiline
              value={reviewMakanan}
              onChangeText={setReviewMakanan}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.btn, styles.btnBatal]}
                onPress={() => setModalVisible(false)}
              >
                <Text>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, styles.btnSimpan]}
                onPress={() => {
                  if (editId) {
                    updateReview();
                  } else {
                    tambahReview();
                  }
                }}
              >
                <Text style={styles.saveText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#FFF8F0",
  },

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#E67E22",
  },

  email: {
    color: "#777",
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statBox: {
    alignItems: "center",
    flex: 1,
    backgroundColor: "#FFD9B3",
    marginHorizontal: 5,
    padding: 12,
    borderRadius: 15,
  },

  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#5D4037",
  },

  statLabel: {
    fontSize: 12,
    color: "#5D4037",
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#E67E22",
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#5D4037",
  },

  date: {
    color: "gray",
    marginTop: 5,
  },

  row: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },

  editBtn: {
    backgroundColor: "#2196F3",
    padding: 8,
    borderRadius: 8,
  },

  deleteBtn: {
    backgroundColor: "#f44336",
    padding: 8,
    borderRadius: 8,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  floatingButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#E67E22",
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },

  plusText: {
    fontSize: 35,
    color: "#fff",
  },

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalView: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 20,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#E67E22",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "#fafafa",
  },

  textArea: {
    height: 100,
    textAlignVertical: "top",
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },

  btn: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
  },

  btnBatal: {
    backgroundColor: "#f2f2f2",
  },

  btnSimpan: {
    backgroundColor: "#E67E22",
  },

  saveText: {
    color: "#fff",
    fontWeight: "bold",
  },
});