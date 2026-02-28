import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { getDatabase, ref, onValue } from "firebase/database";
import { auth } from "../../utils/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

export default function Inicio({ navigation }) {
  const [guias, setGuias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (usuario) => {
      if (usuario) {
        setUser(usuario);
        cargarGuias(usuario.uid);
      } else {
        setUser(null);
        setGuias([]);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const cargarGuias = (uid) => {
    const db = getDatabase();
    const guiasRef = ref(db, `users/${uid}/guias`);

    onValue(guiasRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const lista = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setGuias(lista);
      } else {
        setGuias([]);
      }

      setLoading(false);
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <Text>Usuario no autenticado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {guias.length === 0 ? (
        <Text style={styles.empty}>No tienes guías aún</Text>
      ) : (
        <FlatList
          data={guias}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("study", { guia: item })
              }
            >
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.fecha}>
                {new Date(item.creadaEn).toLocaleDateString()}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#EEF2F7",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    elevation: 3,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "700",
  },
  fecha: {
    marginTop: 6,
    fontSize: 13,
    color: "#718096",
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#718096",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});