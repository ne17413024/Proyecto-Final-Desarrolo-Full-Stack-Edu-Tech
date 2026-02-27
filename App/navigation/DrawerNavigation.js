import React from "react";
import { Alert, Dimensions  } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebaseConfig";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import TabNavigation from "./TabNavigation";
import ajustes from "../screens/ajustes";
import profile from "../screens/profile";
import QuizScreen from "../screens/QuizScreen";


const Drawer = createDrawerNavigator();
const { width } = Dimensions.get("window");

export default function DrawerNavigation({ navigation }) {
  const insets = useSafeAreaInsets();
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
        drawerPosition: "right",
        headerShown: true,

        headerStyle: {
          backgroundColor: "#FFFFFF",
          elevation: 0,
          shadowColor: "transparent",
        },

        headerTintColor: "#2D3748",

        headerTitleStyle: {
          fontWeight: "700",
          letterSpacing: 0.5,
        },
        
        drawerContentContainerStyle: {
          paddingTop: insets.top + 20,
        },

        drawerStyle: {
          width: width * 0.62,
          backgroundColor: "#FFFFFF",
        },

        drawerActiveTintColor: "#E76F51",
        drawerActiveBackgroundColor: "rgba(231,111,81,0.12)",

        drawerInactiveTintColor: "#4A5563",

        drawerLabelStyle: {
          fontSize: 15,
          fontWeight: "600",
        },

        overlayColor: "rgba(0,0,0,0.2)",
      }}
    >

      <Drawer.Screen
        name="Tabs"
        component={TabNavigation}
        options={{
          title: "Inicio",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="Perfil"
        component={profile}
        options={{
          title: "Perfil",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="Ajustes"
        component={ajustes}
        options={{
          title: "ajustes",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cog-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="QuizScreen"
        component={QuizScreen}
        options={{
          title: "QuizScreen",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" size={size} color={color} />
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
