import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Switch,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { getDatabase, ref, push } from "firebase/database";
import { auth } from "../utils/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";

export default function Agregar() {
  const [nombreGuia, setNombreGuia] = useState("");
  const [publico, setPublico] = useState(false);

  const [preguntas, setPreguntas] = useState([
    {
      pregunta: "",
      a: "",
      b: "",
      c: "",
      correcta: "",
      open: false,
    },
  ]);

  const eliminarPregunta = (index) => {
    if (preguntas.length === 1) {
      Alert.alert("Mínimo 1 pregunta", "Debe existir al menos una pregunta.");
      return;
    }

    Alert.alert(
      "Eliminar pregunta",
      "¿Estás seguro que quieres eliminar esta pregunta?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => {
            const copia = [...preguntas];
            copia.splice(index, 1);
            setPreguntas(copia);
          },
        },
      ]
    );
  };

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

  const subirGuia = async () => {
    if (!auth.currentUser) {
      Alert.alert("Error", "Usuario no autenticado");
      return;
    }

    if (!nombreGuia.trim()) {
      Alert.alert("Error", "Escribe el nombre de la guía");
      return;
    }

    for (let p of preguntas) {
      if (!p.pregunta || !p.a || !p.b || !p.c || !p.correcta) {
        Alert.alert("Error", "Completa todas las preguntas");
        return;
      }
    }

    const db = getDatabase();

    // 🔥 ahora se guarda dentro del usuario
    const guiasRef = ref(
      db,
      `users/${auth.currentUser.uid}/guias`
    );

    const nuevaGuia = {
      nombre: nombreGuia,
      creadaEn: Date.now(),
      publico: publico, 
      preguntas: preguntas.map(({ open, ...rest }) => rest),
    };

    try {
      await push(guiasRef, nuevaGuia);

      Alert.alert("✅ Éxito", "Guía subida correctamente");

      setPublico(false);
      setNombreGuia("");
      setPreguntas([
        {
          pregunta: "",
          a: "",
          b: "",
          c: "",
          correcta: "",
          open: false,
        },
      ]);
    } catch (error) {
      console.log(error);
      Alert.alert("❌ Error", "No se pudo subir la guía");
    }
  };

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      nestedScrollEnabled={true}
    >

      {/* NOMBRE GUIA */}
      <TextInput
        style={styles.inputNombre}
        placeholder="Nombre de la guía"
        placeholderTextColor="#94A3B8"
        value={nombreGuia}
        onChangeText={setNombreGuia}
      />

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

      {preguntas.map((item, index) => (
        <View key={index} style={styles.card}>

          <View style={styles.headerPregunta}>
            <Text style={styles.subtitulo}>
              Pregunta {index + 1}
            </Text>

            <TouchableOpacity
              onPress={() => eliminarPregunta(index)}
              style={styles.deleteIconButton}
            >
              <Ionicons name="trash-outline" size={22} color="#E76F51" />
            </TouchableOpacity>
          </View>

          <TextInput
            placeholder="Escribe la pregunta"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={item.pregunta}
            onChangeText={(text) =>
              actualizarPregunta(index, "pregunta", text)
            }
          />

          <TextInput
            placeholder="Respuesta A"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={item.a}
            onChangeText={(text) =>
              actualizarPregunta(index, "a", text)
            }
          />

          <TextInput
            placeholder="Respuesta B"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={item.b}
            onChangeText={(text) =>
              actualizarPregunta(index, "b", text)
            }
          />

          <TextInput
            placeholder="Respuesta C"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={item.c}
            onChangeText={(text) =>
              actualizarPregunta(index, "c", text)
            }
          />

          {/* DROPDOWN */}
          <View style={{ zIndex: 1000 - index }}>
          <DropDownPicker
            open={item.open}
            value={item.correcta}
            items={[
              { label: "Respuesta A", value: "a" },
              { label: "Respuesta B", value: "b" },
              { label: "Respuesta C", value: "c" },
            ]}
            setOpen={(open) =>
              actualizarPregunta(index, "open", open)
            }
            setValue={(callback) =>
              actualizarPregunta(
                index,
                "correcta",
                callback(item.correcta)
              )
            }
            placeholder="Selecciona la respuesta correcta"
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropdownContainer}
            dropDownDirection="TOP"   // 🔥 ESTA ES LA CLAVE
            listMode="SCROLLVIEW"
            textStyle={{ color: COLORS.primaryText, fontWeight: "600" }}
            placeholderStyle={{ color: "#94A3B8" }}
            listItemLabelStyle={{ color: COLORS.primaryText }}
            theme="LIGHT"
          />
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.botonAgregar} onPress={agregarPregunta}>
        <Text style={styles.textoBoton}>➕ Agregar pregunta</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonSubir} onPress={subirGuia}>
        <Text style={styles.textoBoton}>📤 Subir guía</Text>
      </TouchableOpacity>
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

  inputNombre: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.primaryText,
    padding: 18,
    borderRadius: 16,
    fontSize: 18,
    marginBottom: 28,
    fontWeight: "700",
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