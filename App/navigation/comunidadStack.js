import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Comunidad from "../screens/Comunidad/comunidad";
import ver from "../screens/Comunidad/ver"

const Stack = createNativeStackNavigator();

export default function comunidadStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Comunidad" component={Comunidad} />
      <Stack.Screen name="ver" component={ver} />
    </Stack.Navigator>
  );
}
