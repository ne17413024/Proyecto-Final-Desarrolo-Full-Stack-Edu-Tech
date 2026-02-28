import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { getDatabase, ref, onValue } from "firebase/database";
import { app } from "../utils/firebaseConfig"; // ajusta la ruta

export default function Guias() {
  const [guiasPorUsuario, setGuiasPorUsuario] = useState([]);
  const [totalGuias, setTotalGuias] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const db = getDatabase(app);
    const usersRef = ref(db, "users"); // cambia si es necesario

    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        let total = 0;

        const resultado = Object.keys(data).map((uid) => {
          const usuario = data[uid];
          const guias = usuario.guias ? Object.keys(usuario.guias) : [];
          const cantidadGuias = guias.length;

          total += cantidadGuias;

          return {
            id: uid,
            nombre: usuario.nombre || "Sin nombre",
            correo: usuario.correo || "Sin correo",
            cantidadGuias,
          };
        });

        setGuiasPorUsuario(resultado);
        setTotalGuias(total);
      } else {
        setGuiasPorUsuario([]);
        setTotalGuias(0);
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
        📚 Total de Guías: {totalGuias}
      </Text>

      <FlatList
        data={guiasPorUsuario}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.nombre}</Text>
            <Text style={styles.info}>📧 {item.correo}</Text>
            <Text style={styles.info}>
              📝 Guías creadas: {item.cantidadGuias}
            </Text>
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