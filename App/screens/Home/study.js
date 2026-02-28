import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { getDatabase, ref, get, update } from "firebase/database";
import { auth } from "../../utils/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";

export default function Study({ route, navigation }) {
  const { guia } = route.params;

  const [respuestas, setRespuestas] = useState({});
  const [mostrarResultado, setMostrarResultado] = useState(false);

  const totalPreguntas = guia.preguntas.length;

  const seleccionar = (index, opcion) => {
    if (respuestas[index]) return;

    const nuevasRespuestas = {
      ...respuestas,
      [index]: opcion,
    };

    setRespuestas(nuevasRespuestas);

    // 🔥 Si ya respondió todas, mostrar resultados
    if (Object.keys(nuevasRespuestas).length === totalPreguntas) {
      setMostrarResultado(true);
    }
  };

  const calcularResultados = () => {
    let buenas = 0;
    let malas = 0;

    guia.preguntas.forEach((p, index) => {
      if (respuestas[index] === p.correcta) {
        buenas++;
      } else {
        malas++;
      }
    });

    return { buenas, malas };
  };

  const guardarEstadisticas = async () => {
    if (!auth.currentUser) return;

    const db = getDatabase();
    const uid = auth.currentUser.uid;
    const guiaId = guia.id;

    const hoy = new Date();
    const fecha = `${hoy.getDate()}-${hoy.getMonth() + 1}-${hoy.getFullYear()}`;

    const { buenas, malas } = calcularResultados();

    const statsRef = ref(
      db,
      `users/${uid}/guias/${guiaId}/estadisticas/${fecha}`
    );

    try {
      const snapshot = await get(statsRef);

      if (snapshot.exists()) {
        const data = snapshot.val();

        await update(statsRef, {
          buenas: (data.buenas || 0) + buenas,
          malas: (data.malas || 0) + malas,
        });
      } else {
        await update(statsRef, {
          buenas,
          malas,
        });
      }

      navigation.navigate("inicio")
      Alert.alert("🔥 Guardado", "Estadísticas actualizadas");
    } catch (error) {
      console.log(error);
    }
  };

  const getColor = (index, opcion, correcta) => {
    const respuestaUsuario = respuestas[index];

    if (!respuestaUsuario) return COLORS.neutralOption;

    if (respuestaUsuario === correcta && opcion === correcta) {
      return COLORS.correct;
    }

    if (respuestaUsuario !== correcta) {
      if (opcion === respuestaUsuario) {
        return COLORS.incorrect;
      }

      if (opcion === correcta) {
        return COLORS.highlight;
      }
    }

    return COLORS.neutralOption;
  };

  const { buenas, malas } = calcularResultados();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{guia.nombre}</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate("settings", { guia })}
        >
          <Ionicons name="settings-outline" size={24} color={COLORS.accentOrange} />
        </TouchableOpacity>
      </View>

      {/* 🔥 RESULTADO */}
      {mostrarResultado && (
        <View style={styles.resultCard}>
          <Text style={styles.resultText}>
            ✅ Buenas: {buenas}
          </Text>
          <Text style={styles.resultText}>
            ❌ Malas: {malas}
          </Text>
        </View>
      )}

      {guia.preguntas.map((p, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.question}>
            {index + 1}. {p.pregunta}
          </Text>

          {["a", "b", "c"].map((op) => (
            <TouchableOpacity
              key={op}
              style={[
                styles.option,
                {
                  backgroundColor: getColor(
                    index,
                    op,
                    p.correcta
                  ),
                },
              ]}
              onPress={() => seleccionar(index, op)}
              disabled={!!respuestas[index]}
            >
              <Text style={styles.optionText}>
                {op.toUpperCase()}. {p[op]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}

      {mostrarResultado && (
        <TouchableOpacity
          style={styles.finishButton}
          onPress={guardarEstadisticas}
        >
          <Text style={styles.finishText}>
            Guardar intento
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const COLORS = {
  background: "#EEF2F7",
  card: "#FFFFFF",
  primaryText: "#2D3748",
  secondaryText: "#718096",
  neutralOption: "#E2E8F0",
  correct: "#22C55E",
  incorrect: "#EF4444",
  highlight: "#F4C430",
  accentOrange: "#E76F51",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 24,
  },

  title: {
    color: COLORS.primaryText,
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 20,
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  resultCard: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 3,
  },

  resultText: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.primaryText,
  },

  card: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 20,
    marginBottom: 22,
    elevation: 4,
  },

  question: {
    color: COLORS.primaryText,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 18,
  },

  option: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 12,
  },

  optionText: {
    color: COLORS.primaryText,
    fontSize: 15,
    fontWeight: "600",
  },

  finishButton: {
    backgroundColor: COLORS.accentOrange,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 40,
  },

  finishText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },
});