import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import homeStack from "./homeStack";
import estadisticas from "../screens/estadisticas";
import comunidadStack from "../navigation/comunidadStack"
import agregar from "../screens/agregar";

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  const insets = useSafeAreaInsets(); // 👈 ESTA ES LA CLAVE

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 0,
          height: 60 + insets.bottom, // 👈 suma el espacio real del sistema
          paddingBottom: insets.bottom, // 👈 evita que lo tapen los botones
          paddingTop: 10,
          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },

        tabBarIcon: ({ focused }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Crear") {
            iconName = focused ? "add-circle" : "add-circle-outline";
          } else if (route.name === "estadisticas") {
            iconName = focused ? "stats-chart" : "stats-chart-outline";
          } else if (route.name === "comunidad") {
            iconName = focused ? "people" : "people-outline";
          }

          return (
            <Ionicons
              name={iconName}
              size={24}
              color={focused ? "#E76F51" : "#9CA3AF"}
            />
          );
        },

        tabBarActiveTintColor: "#E76F51",
        tabBarInactiveTintColor: "#9CA3AF",
      })}
    >
      <Tab.Screen name="Home" component={homeStack} />
      <Tab.Screen name="estadisticas" component={estadisticas} />
      <Tab.Screen name="comunidad" component={comunidadStack} />
      <Tab.Screen name="Crear" component={agregar} />
    </Tab.Navigator>
  );
}