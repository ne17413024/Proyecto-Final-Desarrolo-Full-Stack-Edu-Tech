import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Switch,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { getDatabase, ref, update, remove  } from "firebase/database";
import { auth } from "../../utils/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";

export default function Settings({ route, navigation }) {
  const { guia } = route.params;

  const [nombreGuia, setNombreGuia] = useState(guia.nombre);
  const [publico, setPublico] = useState(guia.publico || false);
  const [notificacion, setNotificacion] = useState(guia.notificacion || false);
  const [intervalo, setIntervalo] = useState(guia.intervalo?.toString() || "10");
  const [diasSeleccionados, setDiasSeleccionados] = useState(guia.dias || []);

  const dias = [
    { label: "L", value: 1 },
    { label: "M", value: 2 },
    { label: "MI", value: 3 },
    { label: "J", value: 4 },
    { label: "V", value: 5 },
    { label: "S", value: 6 },
    { label: "D", value: 0 },
  ];

  const toggleDia = (dia) => {
    if (diasSeleccionados.includes(dia)) {
      setDiasSeleccionados(diasSeleccionados.filter(d => d !== dia));
    } else {
      setDiasSeleccionados([...diasSeleccionados, dia]);
    }
  };

  async function programarNotificaciones() {
    const { status } = await Notifications.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permiso requerido para notificaciones");
      return;
    }

    await Notifications.cancelAllScheduledNotificationsAsync();

    const minutos = parseInt(intervalo);

    if (!minutos || minutos <= 0) {
      Alert.alert("Intervalo inválido");
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: nombreGuia,
        body: "Tienes una nueva pregunta 📚",
        data: { guiaId: guia.id },
        sound: true,
      },
      trigger: {
        type: "timeInterval",
        seconds: minutos * 60,
        repeats: true,
      },
    });
  }

  const [preguntas, setPreguntas] = useState(
    guia.preguntas.map((p) => ({
      ...p,
      open: false,
    }))
  );

  const agregarPregunta = () => {
    setPreguntas([
      ...preguntas,
      {
        pregunta: "",
        a: "",
        b: "",
        c: "",
        correcta: "",
        open: false,
      },
    ]);
  };

  const actualizarPregunta = (index, campo, valor) => {
    const copia = [...preguntas];
    copia[index][campo] = valor;
    setPreguntas(copia);
  };

  const eliminarGuia = () => {
    Alert.alert(
      "Eliminar guía",
      "¿Estás seguro que quieres eliminar esta guía? Esta acción no se puede deshacer.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              const db = getDatabase();
              const uid = auth.currentUser.uid;

              await remove(ref(db, `users/${uid}/guias/${guia.id}`));

              Alert.alert("Guía eliminada");
              navigation.navigate("inicio");
            } catch (error) {
              console.log(error);
            }
          },
        },
      ]
    );
  };

  const eliminarPregunta = (index) => {
    const copia = [...preguntas];
    copia.splice(index, 1);
    setPreguntas(copia);
  };

  const guardarCambios = async () => {
    const db = getDatabase();
    const uid = auth.currentUser.uid;

    try {
      await update(
        ref(db, `users/${uid}/guias/${guia.id}`),
        {
          nombre: nombreGuia,
          notificacion: notificacion,
          intervalo: intervalo,
          dias: diasSeleccionados,
          publico: publico,
          preguntas: preguntas.map(({ open, ...rest }) => rest),
        }
      );

      if (notificacion) {
        await programarNotificaciones();
      } else {
        await Notifications.cancelAllScheduledNotificationsAsync();
      }

      Alert.alert("✅ Guardado", "Guía actualizada");
      navigation.navigate("inicio");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      
      <View style={styles.headerGuia}>
        <TextInput
          style={styles.inputNombre}
          value={nombreGuia}
          onChangeText={setNombreGuia}
          placeholder="Nombre de la guía"
        />

        <TouchableOpacity
          onPress={eliminarGuia}
          style={styles.deleteGuiaButton}
        >
          <Ionicons name="trash-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* SWITCH PUBLICO */}
      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>
          Público: {publico ? "ON 🌍" : "OFF 🔒"}
        </Text>

        <Switch
          value={publico}
          onValueChange={setPublico}
          trackColor={{ false: "#CBD5E0", true: "#E76F51" }}
          thumbColor="#FFFFFF"
        />
      </View>

      {notificacion && (
        <View style={styles.notifCard}>

          <Text style={styles.sectionTitle}>
            Cada cuantos minutos
          </Text>

          <TextInput
            style={styles.intervalInput}
            keyboardType="numeric"
            value={intervalo}
            onChangeText={setIntervalo}
            placeholder="10"
          />

          <Text style={styles.sectionTitle}>
            Días de notificación
          </Text>

          <View style={styles.diasContainer}>
            {dias.map((dia) => (
              <TouchableOpacity
                key={dia.value}
                style={[
                  styles.diaCircle,
                  diasSeleccionados.includes(dia.value) && styles.diaSelected
                ]}
                onPress={() => toggleDia(dia.value)}
              >
                <Text
                  style={[
                    styles.diaText,
                    diasSeleccionados.includes(dia.value) && { color: "#FFF" }
                  ]}
                >
                  {dia.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

        </View>
      )}

      {/* SWITCH NOTIFICACIONES */}
      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>
          Notificaciones: {notificacion ? "ON 🔔" : "OFF 🔕"}
        </Text>

        <Switch
          value={notificacion}
          onValueChange={setNotificacion}
          trackColor={{ false: "#CBD5E0", true: "#E76F51" }}
          thumbColor="#FFFFFF"
        />
      </View>

      {/* PREGUNTAS */}
      {preguntas.map((p, index) => (
        <View key={index} style={styles.card}>

          <View style={styles.headerPregunta}>
            <Text style={styles.subtitulo}>
              Pregunta {index + 1}
            </Text>

            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  "Eliminar pregunta",
                  "¿Estás seguro que quieres eliminar esta pregunta?",
                  [
                    { text: "Cancelar", style: "cancel" },
                    {
                      text: "Eliminar",
                      style: "destructive",
                      onPress: () => eliminarPregunta(index),
                    },
                  ]
                )
              }
              style={styles.deleteIconButton}
            >
              <Ionicons name="trash-outline" size={22} color="#E76F51" />
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            value={p.pregunta}
            onChangeText={(text) =>
              actualizarPregunta(index, "pregunta", text)
            }
            placeholder="Escribe la pregunta"
          />

          <TextInput
            style={styles.input}
            value={p.a}
            onChangeText={(text) =>
              actualizarPregunta(index, "a", text)
            }
            placeholder="Respuesta A"
          />

          <TextInput
            style={styles.input}
            value={p.b}
            onChangeText={(text) =>
              actualizarPregunta(index, "b", text)
            }
            placeholder="Respuesta B"
          />

          <TextInput
            style={styles.input}
            value={p.c}
            onChangeText={(text) =>
              actualizarPregunta(index, "c", text)
            }
            placeholder="Respuesta C"
          />

          {/* DROPDOWN CORRECTA */}
          <View style={{ zIndex: 1000 - index }}>
            <DropDownPicker
              open={p.open}
              value={p.correcta}
              items={[ 
                { label: `A: ${p.a || "Respuesta A"}`, value: "a" },
                { label: `B: ${p.b || "Respuesta B"}`, value: "b" },
                { label: `C: ${p.c || "Respuesta C"}`, value: "c" },
              ]}
              setOpen={(open) =>
                actualizarPregunta(index, "open", open)
              }
              setValue={(callback) =>
                actualizarPregunta(
                  index,
                  "correcta",
                  callback(p.correcta)
                )
              }
              placeholder="Selecciona la respuesta correcta"
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              dropDownDirection="TOP"
              listMode="SCROLLVIEW"
            />
          </View>

        </View>
      ))}

      <TouchableOpacity
        style={styles.addButton}
        onPress={agregarPregunta}
      >
        <Text style={styles.addButtonText}>
          ➕ Agregar nueva pregunta
        </Text>
      </TouchableOpacity>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.navigate("inicio")}
        >
          <Text style={styles.cancelText}>
            Cancelar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={guardarCambios}
        >
          <Text style={styles.saveText}>
            Guardar cambios
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}


const COLORS = {
  background: "#EEF2F7",
  card: "#FFFFFF",
  primaryText: "#2D3748",
  secondaryText: "#718096",
  border: "#E2E8F0",
  accentOrange: "#E76F51",
  accentOrangeSoft: "rgba(231,111,81,0.12)",
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: COLORS.background,
  },

  notifCard: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
  },

  sectionTitle: {
    fontWeight: "700",
    fontSize: 15,
    marginBottom: 10,
  },

  intervalInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },

  diasContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  diaCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.accentOrange,
    justifyContent: "center",
    alignItems: "center",
  },

  diaSelected: {
    backgroundColor: COLORS.accentOrange,
  },
  diaText: {
    fontWeight: "700",
  },

  inputNombre: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.primaryText,
    padding: 18,
    borderRadius: 16,
    fontSize: 18,
    fontWeight: "700",
  },

  headerGuia: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
  },

  deleteGuiaButton: {
    backgroundColor: "#E76F51",
    marginLeft: 12,
    padding: 14,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },

  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  switchLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primaryText,
  },

  card: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 18,
    marginBottom: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  subtitulo: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primaryText,
    marginBottom: 14,
  },

  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.primaryText,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
  },

  dropdown: {
    backgroundColor: "#F8FAFC",
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    marginTop: 10,
  },

  dropdownContainer: {
    backgroundColor: "#FFFFFF",
    borderColor: COLORS.border,
    borderRadius: 14,
  },

  botonAgregar: {
    backgroundColor: COLORS.accentOrangeSoft,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 14,
  },

  botonSubir: {
    backgroundColor: COLORS.accentOrange,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },

  textoBoton: {
    color: COLORS.primaryText,
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.4,
  },

  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 40,
  },

  saveButton: {
    flex: 1,
    backgroundColor: COLORS.accentOrange,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    marginLeft: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },

  saveText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginRight: 10,
  },

  cancelText: {
    color: COLORS.secondaryText,
    fontWeight: "700",
    fontSize: 16,
  },

  addButton: {
    backgroundColor: COLORS.accentOrangeSoft,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.accentOrange,
  },

  addButtonText: {
    color: COLORS.primaryText,
    fontWeight: "700",
    fontSize: 16,
  },

  headerPregunta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  deleteIconButton: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: "rgba(231,111,81,0.1)",
  },
});