import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Platform,
  Alert,
} from "react-native";

export default function Register({ navigation }) {
  const [nombre, setNombre] = useState(""); // ✅ nuevo estado
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const showAlert = (title, message) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const handleRegister = async () => {
    if (!nombre || !email || !password || !confirmPassword) {
      showAlert("Error", "Completa todos los campos");
      return;
    }

    if (password !== confirmPassword || password.length < 6) {
      showAlert(
        "Error",
        "Las contraseñas no coinciden o la contraseña es muy corta (mínimo 6 caracteres)"
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://dd2a-2800-6c0-3-00-1176.ngrok-free.app/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre,   // ✅ ahora sí se envía
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        showAlert("Error", data.detail || "Error al registrar");
        return;
      }

      showAlert("Cuenta creada", "Usuario registrado correctamente");
      navigation.goBack();

    } catch (error) {
      showAlert("Error", "No se pudo conectar al servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear cuenta ✨</Text>

      {/* ✅ INPUT NOMBRE CORREGIDO */}
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        placeholderTextColor="#999"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        placeholderTextColor="#999"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        placeholderTextColor="#999"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirmar contraseña"
        placeholderTextColor="#999"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={styles.registerButton}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.registerText}>
          {loading ? "Creando..." : "Crear cuenta"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Volver al login</Text>
      </TouchableOpacity>
    </View>
  );
}

const COLORS = {
  primaryDark: "#4A5563",
  accentOrange: "#E76F51",
  accentYellow: "#F4C430",
  light: "#F4F6F8",
  white: "#FFFFFF",
  grayText: "#A0A7B1",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    padding: 28,
    justifyContent: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.white,
    marginBottom: 32,
    letterSpacing: 1,
    textAlign: "center",
  },
  input: {
    backgroundColor: COLORS.light,
    color: COLORS.primaryDark,
    padding: 16,
    borderRadius: 14,
    marginBottom: 18,
    fontSize: 16,
  },
  registerButton: {
    backgroundColor: COLORS.accentOrange,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  registerText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },
  link: {
    color: COLORS.accentYellow,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "700",
  },
});