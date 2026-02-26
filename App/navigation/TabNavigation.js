import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import Home from "../screens/home";
import Profile from "../screens/profile";
import agregar from "../screens/agregar";
import homeStack from "./homeStack";
import settingStack from "./settingStack";
import estadisticas from "../screens/estadisticas";
import comunidad from "../screens/comunidad";

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 0,
          height: 75,
          paddingBottom: 10,
          paddingTop: 10,
          elevation: 10,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },

        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Agregar") {
            iconName = focused ? "add-circle" : "add-circle-outline";
          } else if (route.name === "Setting") {
            iconName = focused ? "settings" : "settings-outline";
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
      <Tab.Screen name="comunidad" component={comunidad} /> 
      <Tab.Screen name="Setting" component={settingStack} />
      <Tab.Screen name="Agregar" component={agregar} />
    </Tab.Navigator>
  );
}
