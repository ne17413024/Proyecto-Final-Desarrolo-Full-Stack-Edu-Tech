import React from "react";
import { Alert, Dimensions  } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebaseConfig";

import settings from "../screens/settings"
import profile from "../screens/users";
import home from "../screens/home"
import guias from "../screens/guias"

const Drawer = createDrawerNavigator();
const { width } = Dimensions.get("window");

export default function DrawerNavigation({ navigation }) {
  const handleLogout = () => {
    Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro de que deseas salir?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Salir",
          style: "destructive",
          onPress: async () => { await signOut(auth); navigation.replace("Login"); }

        },
      ]
    );
  };

  return (
    <Drawer.Navigator
      screenOptions={{
        drawerPosition: "left",
        headerShown: true,

        // HEADER
        headerStyle: {
          backgroundColor: "#2D3748",
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: "#F4F4F4",
        headerTitleStyle: {
          fontWeight: "700",
          letterSpacing: 1,
        },

        // DRAWER
        drawerStyle: {
          width: width > 900 ? width * 0.18 : width * 0.65,
          backgroundColor: "#4A5568",
          borderRightWidth: 0,
        },

        drawerActiveTintColor: "#FFFFFF",
        drawerActiveBackgroundColor: "#E07A3F",

        drawerInactiveTintColor: "#E2E8F0",

        drawerLabelStyle: {
          fontSize: 15,
          fontWeight: "600",
          marginLeft: -10,
        },

        overlayColor: "rgba(0,0,0,0.4)",
      }}
    >

      <Drawer.Screen
        name="home"
        component={home}
        options={{
          title: "home",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="Usuarios"
        component={profile}
        options={{
          title: "Usuarios",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="Guias"
        component={guias}
        options={{
          title: "Guias",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="book-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="Ajustes"
        component={settings}
        options={{
          title: "ajustes",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cog-outline" size={size} color={color} />
          ),
        }}
      />

      {/* LOGOUT */}
      <Drawer.Screen
        name="Logout"
        component={() => null}
        options={{
          title: "Cerrar sesión",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="log-out-outline" size={size} color={color} />
          ),
        }}
        listeners={{
          drawerItemPress: (e) => {
            e.preventDefault();
            handleLogout();
          },
        }}
      />
    </Drawer.Navigator>
  );
}
