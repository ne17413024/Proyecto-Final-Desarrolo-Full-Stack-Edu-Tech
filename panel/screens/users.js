import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  ActivityIndicator 
} from "react-native";
import { getDatabase, ref, onValue } from "firebase/database";
import { app } from "../utils/firebaseConfig"; // ajusta la ruta

export default function Users() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getDatabase(app);
    const usersRef = ref(db, "users");

    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const usersArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        setUsers(usersArray);
      } else {
        setUsers([]);
      }

      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00FFAA" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>
        Usuarios Registrados: {users.length}
      </Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.nombre}</Text>
            <Text style={styles.info}>📧 {item.correo}</Text>
            <Text style={styles.info}>📱 {item.telefono}</Text>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2F7",
    paddingTop: 60,
    paddingHorizontal: 22,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: "#EEF2F7",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "#2D3748",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 22,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  name: {
    color: "#E76F51",
    fontSize: 18,
    fontWeight: "800",
  },

  info: {
    color: "#4A5568",
    fontSize: 14,
    marginTop: 6,
    fontWeight: "600",
  },
});