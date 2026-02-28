import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { getAuth } from "firebase/auth";
import { getDatabase, ref, push, set } from "firebase/database";

export default function Ver({ navigation }) {
  const route = useRoute();
  const { guia } = route.params;

  const auth = getAuth();
    const db = getDatabase();

    const agregarAMisGuias = async () => {
    try {
        const user = auth.currentUser;

        if (!user) {
        Alert.alert("Error", "Debes iniciar sesión");
        return;
        }

        const nuevaGuiaRef = push(
        ref(db, `users/${user.uid}/guias`)
        );

        await set(nuevaGuiaRef, {
        nombre: guia.nombre,
        creadaEn: Date.now(),
        publico: false,
        preguntas: guia.preguntas || {},
        estadisticas: {},
        clonadaDe: guia.nombreCreador || "Comunidad"
        });

        
        Alert.alert("✅ Éxito", "Guía agregada a tus guías");
        navigation.navigate("Comunidad")

    } catch (error) {
        console.log(error);
        Alert.alert("Error", "No se pudo agregar la guía");
    }
    };

  // 🔥 Convertimos preguntas en array
  const preguntasArray = guia.preguntas
    ? Object.values(guia.preguntas)
    : [];

  // 🔥 Función para obtener texto correcto
  const obtenerTextoCorrecto = (pregunta) => {
    if (pregunta.correcta === "a") return pregunta.a;
    if (pregunta.correcta === "b") return pregunta.b;
    if (pregunta.correcta === "c") return pregunta.c;
    return "No definida";
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.title}>
        {guia.nombre}
      </Text>

      <Text style={styles.creator}>
        👤 Creado por: {guia.nombreCreador}
      </Text>

      <Text style={styles.subtitle}>
        📚 Preguntas:
      </Text>

      {preguntasArray.length > 0 ? (
        preguntasArray.map((pregunta, index) => (
          <View key={index} style={styles.card}>
            
            {/* Pregunta */}
            <Text style={styles.question}>
              {index + 1}. {pregunta.pregunta}
            </Text>

            {/* Opciones */}
            <Text style={styles.option}>
              A) {pregunta.a}
            </Text>

            <Text style={styles.option}>
              B) {pregunta.b}
            </Text>

            <Text style={styles.option}>
              C) {pregunta.c}
            </Text>

            {/* Respuesta correcta */}
            <Text style={styles.correct}>
              ✅ Respuesta correcta: {obtenerTextoCorrecto(pregunta)}
            </Text>

          </View>
        ))
      ) : (
        <Text>No hay preguntas en esta guía</Text>
      )}

      <View style={{ height: 30 }} />

        <TouchableOpacity
        style={styles.addButton}
        onPress={agregarAMisGuias}
        >
        <Ionicons name="download-outline" size={22} color="#FFF" />
        <Text style={styles.addButtonText}>
            Agregar a mis guías
        </Text>
        </TouchableOpacity>

        <View style={{ height: 50 }} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#EEF2F7",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 6,
  },
  creator: {
    fontSize: 14,
    marginBottom: 20,
    color: "#555",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },
  question: {
    fontWeight: "700",
    marginBottom: 8,
    fontSize: 15,
  },
  option: {
    marginLeft: 8,
    color: "#444",
    marginBottom: 4,
  },
  correct: {
    marginTop: 10,
    color: "#22C55E",
    fontWeight: "800",
  },

  addButton: {
  backgroundColor: "#E76F51",
  padding: 16,
  borderRadius: 18,
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  gap: 8,
  elevation: 4,
},

addButtonText: {
  color: "#FFF",
  fontWeight: "700",
  fontSize: 16,
},
});