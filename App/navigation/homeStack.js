import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "../screens/Home/home";
import study from "../screens/Home/study";
import settings from "../screens/Home/settings"

const Stack = createNativeStackNavigator();

export default function homeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="inicio" component={Home} />
      <Stack.Screen name="study" component={study} />
      <Stack.Screen name="settings" component={settings} />
    </Stack.Navigator>
  );
}
