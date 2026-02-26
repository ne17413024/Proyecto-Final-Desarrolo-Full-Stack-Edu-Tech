import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { getDatabase, ref, onValue } from "firebase/database";
import { auth } from "../utils/firebaseConfig";

export default function Home({ navigation }) {
  const [guias, setGuias] = useState([]);

  useEffect(() => {
    const db = getDatabase();
    const guiasRef = ref(db, "guias");

    onValue(guiasRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) return;

      const uid = auth.currentUser.uid;

      const guiasUsuario = Object.entries(data)
        .filter(([_, guia]) => guia.user === uid)
        .map(([id, guia]) => ({ id, ...guia }));

      setGuias(guiasUsuario);
    });
  }, []);

  return (
    <View style={styles.container}>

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
            <Text style={styles.guiaNombre}>{item.nombre}</Text>
            <Text style={styles.preguntas}>
              {item.preguntas.length} preguntas
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No tienes guías aún</Text>
        }
      />
    </View>
  );
}

const COLORS = {
  primaryDark: "#6a7c93",
  accentOrange: "#E76F51",
  accentYellow: "#F4C430",
  lightCard: "#F4F6F8",
  white: "#FFFFFF",
  grayText: "#A0A7B1",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    padding: 24,
  },

  card: {
    backgroundColor: COLORS.lightCard,
    padding: 20,
    borderRadius: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },

  guiaNombre: {
    color: COLORS.primaryDark,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.4,
  },

  preguntas: {
    color: COLORS.accentOrange,
    marginTop: 6,
    fontSize: 14,
    fontWeight: "600",
  },

  empty: {
    color: COLORS.grayText,
    textAlign: "center",
    marginTop: 80,
    fontSize: 16,
    fontWeight: "500",
  },
});