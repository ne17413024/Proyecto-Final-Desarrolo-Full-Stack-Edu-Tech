import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  RefreshControl,
  TouchableOpacity 
} from "react-native";
import { getDatabase, ref, get } from "firebase/database";

export default function Comunidad({ navigation }) {
  const [guiasPublicas, setGuiasPublicas] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await cargarGuiasPublicas();
    setRefreshing(false);
  };

  useEffect(() => {
    cargarGuiasPublicas();
  }, []);

  async function cargarGuiasPublicas() {
    try {
      const db = getDatabase();
      const snapshot = await get(ref(db, "users"));

      if (!snapshot.exists()) return;

      const data = snapshot.val();
      const todasLasGuias = [];

      Object.keys(data).forEach((uid) => {
        if (data[uid].guias) {
          Object.keys(data[uid].guias).forEach((guiaId) => {
            const guia = data[uid].guias[guiaId];

            if (guia.publico === true) {
              todasLasGuias.push({
                id: guiaId,
                uid: uid, // 🔥 importante
                nombreCreador: data[uid].nombre || data[uid].correo || "Usuario",
                ...guia,
              });
            }
          });
        }
      });

      setGuiasPublicas(todasLasGuias);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "No se pudieron cargar las guías");
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[COLORS.accentOrange]} // Android
          tintColor={COLORS.accentOrange} // iOS
        />
      }
    >
      <Text style={styles.title}>🌍 Guias Publicas </Text>

      {guiasPublicas.length === 0 ? (
        <Text style={styles.emptyText}>
          No hay guías públicas todavía
        </Text>
      ) : (
        guiasPublicas.map((guia) => (
          <TouchableOpacity
            key={guia.id}
            style={styles.guiaCard}
            onPress={() =>
              navigation.navigate("ver", { guia })
            }
          >
            <Text style={styles.guiaTitle}>
              {guia.nombre}
            </Text>

            <Text style={styles.guiaInfo}>
              👤 {guia.nombreCreador}
            </Text>

            <Text style={styles.guiaInfo}>
              📚 {guia.preguntas?.length || 0} preguntas
            </Text>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}

const COLORS = {
  background: "#EEF2F7",
  card: "#FFFFFF",
  primaryText: "#2D3748",
  secondaryText: "#718096",
  accentOrange: "#E76F51",
  accentYellow: "#F4C430",
  softOrange: "rgba(231,111,81,0.12)",
  softGray: "#E2E8F0",
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: COLORS.background,
    flexGrow: 1,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.primaryText,
    marginBottom: 20,
  },

  emptyText: {
    color: COLORS.secondaryText,
    fontSize: 14,
  },

  guiaCard: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.softGray,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  guiaTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.primaryText,
    marginBottom: 6,
  },

  guiaInfo: {
    fontSize: 14,
    color: COLORS.secondaryText,
  },
});