import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform
} from "react-native";
import { getAuth } from "firebase/auth";
import { getDatabase, ref, get, update } from "firebase/database";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function Profile() {
  const auth = getAuth();
  const db = getDatabase();

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [loading, setLoading] = useState(true);
  const [fechaNacimiento, setFechaNacimiento] = useState(null);
  const [mostrarPicker, setMostrarPicker] = useState(false);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      const snapshot = await get(ref(db, `users/${user.uid}`));
      if (snapshot.exists()) {
        const data = snapshot.val();
        setNombre(data.nombre || "");
        setFechaNacimiento(
          data.fechaNacimiento ? new Date(data.fechaNacimiento) : null
        );
        setTelefono(data.telefono || "");
      }
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  const guardarCambios = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await update(ref(db, `users/${user.uid}`), {
        nombre,
        fechaNacimiento: fechaNacimiento
        ? fechaNacimiento.toISOString()
        : null,
        telefono,
      });

      Alert.alert("✅ Éxito", "Perfil actualizado correctamente");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "No se pudo actualizar el perfil");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Cargando perfil...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <View style={styles.header}>
        <Ionicons name="person-circle-outline" size={40} color="#E76F51" />
        <Text style={styles.title}>Mi Perfil</Text>
      </View>

      {/* Nombre */}
      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Tu nombre"
      />

      {/* Fecha nacimiento */}
      <Text style={styles.label}>Fecha de nacimiento</Text>
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setMostrarPicker(true)}
      >
        <Ionicons name="calendar-outline" size={20} color="#555" />
        <Text style={styles.dateText}>
          {fechaNacimiento
            ? fechaNacimiento.toLocaleDateString()
            : "Seleccionar fecha"}
        </Text>
      </TouchableOpacity>

      {mostrarPicker && (
        <DateTimePicker
          value={fechaNacimiento || new Date()}
          mode="date"
          display="default"
          maximumDate={new Date()}
          onChange={(event, selectedDate) => {
            setMostrarPicker(Platform.OS === "ios");
            if (selectedDate) {
              setFechaNacimiento(selectedDate);
            }
          }}
        />
      )}

      {/* Teléfono */}
      <Text style={styles.label}>Número de teléfono</Text>
      <TextInput
        style={styles.input}
        value={telefono}
        onChangeText={setTelefono}
        placeholder="Tu número"
        keyboardType="phone-pad"
      />

      {/* Botón */}
      <TouchableOpacity
        style={styles.button}
        onPress={guardarCambios}
      >
        <Ionicons name="save-outline" size={20} color="#FFF" />
        <Text style={styles.buttonText}>Guardar Cambios</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#EEF2F7",
    flexGrow: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 25,
  },

  dateButton: {
    backgroundColor: "#FFF",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  dateText: {
    fontSize: 14,
    color: "#444",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 25,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#FFF",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  button: {
    marginTop: 30,
    backgroundColor: "#E76F51",
    padding: 16,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    elevation: 4,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 16,
  },
});