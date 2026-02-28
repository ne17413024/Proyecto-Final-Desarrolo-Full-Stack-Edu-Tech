import React, { useEffect, useRef } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { Platform } from "react-native";
import RootNavigation from "./navigation/RootNavigation";
import * as Notifications from "expo-notifications";

export default function App() {
  const navigationRef = useRef();

  useEffect(() => {
    // 🔔 Crear canal en Android
    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#E76F51",
      });
    }

    // 📲 Listener cuando tocan notificación
    const subscription =
      Notifications.addNotificationResponseReceivedListener(
        async (response) => {
          const guiaId =
            response.notification.request.content.data.guiaId;

          if (navigationRef.current && guiaId) {
            navigationRef.current.navigate("QuizScreen", {
              guiaId,
            });
          }
        }
      );

    return () => subscription.remove();
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <RootNavigation />
    </NavigationContainer>
  );
}