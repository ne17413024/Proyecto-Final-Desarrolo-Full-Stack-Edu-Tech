import React, { useState, useEffect  } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Platform, 
  Alert
} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebaseConfig";
import { sendPasswordResetEmail } from "firebase/auth";

import { onAuthStateChanged } from "firebase/auth"; // para mantener la secion activa despues checar

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // Si ya hay sesión iniciada
        navigation.replace("MainApp");
      }
    });

    return unsubscribe; // Limpia el listener al desmontar
  }, []);

  const showAlert = (title, message) => {
      if (Platform.OS === "web") {
        window.alert(`${title}\n\n${message}`);
      } else {
        Alert.alert(title, message);
      }
    };

  const handleForgotPassword = async () => {
    if (!email) {
      showAlert("Correo requerido", "Ingresa tu correo para recuperar la contraseña");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      showAlert(
        "Correo enviado",
        "Te enviamos un enlace para restablecer tu contraseña"
      );
    } catch (error) {
      showAlert("Error", error.message);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      showAlert("Error", "Ingresa correo y contraseña");
      return;
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      showAlert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* LOGO */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/icon.png")} // ajusta la ruta
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.title}>Bienvenido</Text>
      <Text style={styles.subtitle}>Inicia sesión para continuar</Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        placeholderTextColor="#999"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Contraseña"
          placeholderTextColor="#999"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.showText}>
            {showPassword ? "Ocultar" : "Ver"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.loginButton, loading && { opacity: 0.6 }]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.loginText}>
          {loading ? "Entrando..." : "Entrar"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.createAccount}>
          ¿No tienes cuenta? <Text style={styles.link}>Crear una</Text>
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleForgotPassword}>
        <Text style={styles.createAccount}>
          <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const COLORS = {
  primaryDark: "#4A5563",   // Gris azulado del logo
  accentOrange: "#E76F51",  // Lámpara
  accentYellow: "#F4C430",  // Luz
  light: "#F4F6F8",
  white: "#FFFFFF",
  grayText: "#A0A7B1",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    padding: 15,
    justifyContent: "center",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },

  logo: {
    width: 120,
    height: 120,
    borderRadius: 50
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.white,
    marginBottom: 6,
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 15,
    color: COLORS.grayText,
    marginBottom: 36,
  },

  input: {
    backgroundColor: COLORS.light,
    borderWidth: 0,
    color: COLORS.primaryDark,
    padding: 16,
    borderRadius: 14,
    marginBottom: 18,
    fontSize: 16,
  },

  passwordContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.light,
    borderRadius: 14,
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 28,
  },

  passwordInput: {
    flex: 1,
    color: COLORS.primaryDark,
    paddingVertical: 16,
    fontSize: 16,
  },

  showText: {
    color: COLORS.accentOrange,
    fontWeight: "700",
  },

  loginButton: {
    backgroundColor: COLORS.accentOrange,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },

  loginText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  createAccount: {
    color: COLORS.grayText,
    textAlign: "center",
    fontSize: 14,
    marginTop:20
  },

  link: {
    color: COLORS.accentYellow,
    fontWeight: "700",
  },
});