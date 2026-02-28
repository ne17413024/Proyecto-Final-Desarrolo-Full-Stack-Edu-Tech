import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
} from "react-native";
import * as Notifications from "expo-notifications";
import { getAuth } from "firebase/auth";
import { getDatabase, ref, get, update } from "firebase/database";
import { useNavigation } from "@react-navigation/native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function notificacion() {
  const [guiaActual, setGuiaActual] = useState(null);
  const responseListener = useRef();
  const navigation = useNavigation();

  const auth = getAuth();
  const db = getDatabase();

  useEffect(() => {
    setupApp();

    return () => {
      responseListener.current?.remove();
    };
  }, []);

  async function setupApp() {
    await Notifications.requestPermissionsAsync();

    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    // 🔥 Cargar primera guía del usuario
    const user = auth.currentUser;
    const snapshot = await get(
      ref(db, `users/${user.uid}/guias`)
    );

    const data = snapshot.val();
    if (data) {
      const primeraGuia = Object.keys(data)[0];
      setGuiaActual({
        id: primeraGuia,
        ...data[primeraGuia],
      });
    }

    // 🎯 Listener cuando responde notificación
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener(
        (response) => {
          const data =
            response.notification.request.content.data;

          navigation.navigate("QuizScreen", {
            pregunta: data.pregunta,
            guiaId: data.guiaId,
          });
        }
      );
    }
  // 📅 Obtener fecha tipo 26-2-2026
  function obtenerFecha() {
    const hoy = new Date();
    return `${hoy.getDate()}-${hoy.getMonth() + 1}-${hoy.getFullYear()}`;
  }

  // 💾 Guardar en Firebase
  async function guardarResultado(guiaId, esCorrecta) {
    const user = auth.currentUser;
    const fecha = obtenerFecha();

    const statsRef = ref(
      db,
      `users/${user.uid}/guias/${guiaId}/estadisticas/${fecha}`
    );

    const snapshot = await get(statsRef);
    const actuales = snapshot.val() || { buenas: 0, malas: 0 };

    const nuevosDatos = {
      buenas: esCorrecta
        ? actuales.buenas + 1
        : actuales.buenas,
      malas: !esCorrecta
        ? actuales.malas + 1
        : actuales.malas,
    };

    await update(statsRef, nuevosDatos);
  }

  // 📤 Enviar pregunta real
  async function sendQuestion() {
    if (!guiaActual || !guiaActual.preguntas) return;

    const preguntasArray = Object.values(guiaActual.preguntas);

    const random =
      preguntasArray[
        Math.floor(Math.random() * preguntasArray.length)
      ];

    await Notifications.scheduleNotificationAsync({
      content: {
        title: guiaActual.nombre,
        body: random.pregunta,
        data: {
          pregunta: random,
          guiaId: guiaActual.id,
        },
      },
      trigger: null,
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          Notificaciones Quiz
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={sendQuestion}
        >
          <Text style={styles.buttonText}>
            Enviar pregunta de la guía
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const COLORS = {
  background: "#EEF2F7",
  card: "#FFFFFF",
  primaryText: "#2D3748",
  accentOrange: "#E76F51",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "88%",
    backgroundColor: COLORS.card,
    padding: 28,
    borderRadius: 22,
    alignItems: "center",
    elevation: 5,
  },

  title: {
    color: COLORS.primaryText,
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 24,
  },

  button: {
    backgroundColor: COLORS.accentOrange,
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});