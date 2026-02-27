import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRoute } from "@react-navigation/native";
import { getAuth } from "firebase/auth";
import { getDatabase, ref, get, update } from "firebase/database";

export default function QuizScreen({navigation}) {
  const route = useRoute();
  const { pregunta, guiaId } = route.params;

  const auth = getAuth();
  const db = getDatabase();

  async function guardarResultado(esCorrecta) {
    const user = auth.currentUser;
    const hoy = new Date();
    const fecha = `${hoy.getDate()}-${hoy.getMonth() + 1}-${hoy.getFullYear()}`;

    const statsRef = ref(
      db,
      `users/${user.uid}/guias/${guiaId}/estadisticas/${fecha}`
    );

    const snapshot = await get(statsRef);
    const actuales = snapshot.val() || { buenas: 0, malas: 0 };

    await update(statsRef, {
      buenas: esCorrecta ? actuales.buenas + 1 : actuales.buenas,
      malas: !esCorrecta ? actuales.malas + 1 : actuales.malas,
    });

    navigation.navigate("Tabs")
    Alert.alert(esCorrecta ? "✅ Correcto" : "❌ Incorrecto");

  }

  function responder(opcion) {
    const esCorrecta = opcion === pregunta.correcta;
    guardarResultado(esCorrecta);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{pregunta.pregunta}</Text>

      <TouchableOpacity style={styles.button} onPress={() => responder("a")}>
        <Text style={styles.text}>{pregunta.a}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => responder("b")}>
        <Text style={styles.text}>{pregunta.b}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => responder("c")}>
        <Text style={styles.text}>{pregunta.c}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: "center",
  },
  question: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#E76F51",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
});