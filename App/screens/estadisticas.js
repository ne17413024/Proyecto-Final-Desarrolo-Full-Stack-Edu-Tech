import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import {
  BarChart,
  LineChart,
  PieChart,
} from "react-native-chart-kit";
import { getDatabase, ref, onValue } from "firebase/database";
import { getAuth } from "firebase/auth";

import ViewShot from "react-native-view-shot";
import { useRef } from "react";
import { Ionicons } from "@expo/vector-icons";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

const screenWidth = Dimensions.get("window").width;

export default function Estadisticas() {
  const [guias, setGuias] = useState([]);
  const [guiaSeleccionada, setGuiaSeleccionada] = useState(null);
  const [estadisticas, setEstadisticas] = useState({});
  const [loading, setLoading] = useState(true);

  const pieRef = useRef();
  const barRef = useRef();
  const lineRef = useRef();

  // DropDown states
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([]);

  const auth = getAuth();
  const db = getDatabase();

  const descargarPDF = async () => {
    if (!hayEstadisticas) {
      Alert.alert("Sin datos", "No hay estadísticas para descargar.");
      return;
    }

    try {
      // Capturar imágenes
      const pieImage = await pieRef.current.capture();
      const barImage = await barRef.current.capture();
      const lineImage = await lineRef.current.capture();

      const html = `
        <html>
          <body style="font-family: Arial; padding: 20px;">
            <h1>Estadísticas - ${guiaSeleccionada.nombre}</h1>

            <h2>Resumen General</h2>
            <p><strong>Total Buenas:</strong> ${totalBuenas}</p>
            <p><strong>Total Malas:</strong> ${totalMalas}</p>

            <h2>Gráfica Buenas vs Malas</h2>
            <img src="${pieImage}" style="width:100%; margin-bottom:20px;" />

            <h2>Gráfica por Día</h2>
            <img src="${barImage}" style="width:100%; margin-bottom:20px;" />

            <h2>Progreso</h2>
            <img src="${lineImage}" style="width:100%;" />
          </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ html });

      await Sharing.shareAsync(uri);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const guiasRef = ref(db, `users/${user.uid}/guias`);

    onValue(guiasRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const lista = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        setGuias(lista);

        const dropdownItems = lista.map((g) => ({
          label: g.nombre,
          value: g.id,
        }));

        setItems(dropdownItems);
        setValue(lista[0]?.id);
        setGuiaSeleccionada(lista[0]);
      }

      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!value) return;

    const guia = guias.find((g) => g.id === value);
    setGuiaSeleccionada(guia);

    const user = auth.currentUser;

    const statsRef = ref(
      db,
      `users/${user.uid}/guias/${value}/estadisticas`
    );

    onValue(statsRef, (snapshot) => {
      setEstadisticas(snapshot.val() || {});
    });
  }, [value]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={COLORS.accentOrange} />
      </View>
    );
  }

  if (!guiaSeleccionada) {
    return (
      <View style={styles.loader}>
        <Text>No tienes guías aún</Text>
      </View>
    );
  }

  const fechas = Object.keys(estadisticas || {}).sort();

  const buenasPorDia = fechas.map((f) => estadisticas[f]?.buenas || 0);
  const malasPorDia = fechas.map((f) => estadisticas[f]?.malas || 0);

  const totalBuenas = buenasPorDia.reduce((a, b) => a + b, 0);
  const totalMalas = malasPorDia.reduce((a, b) => a + b, 0);

  const hayEstadisticas =
    fechas.length > 0 && (totalBuenas > 0 || totalMalas > 0);

  const pieData = [
    {
      name: "Buenas",
      population: totalBuenas,
      color: COLORS.correct,
      legendFontColor: COLORS.primaryText,
      legendFontSize: 14,
    },
    {
      name: "Malas",
      population: totalMalas,
      color: COLORS.incorrect,
      legendFontColor: COLORS.primaryText,
      legendFontSize: 14,
    },
  ];

  const barData = {
    labels: fechas,
    datasets: [
      { data: buenasPorDia },
      { data: malasPorDia },
    ],
    legend: ["Buenas", "Malas"],
  };

  const lineData = {
    labels: fechas,
    datasets: [
      {
        data: buenasPorDia,
        strokeWidth: 2,
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: "#FFFFFF",
    backgroundGradientTo: "#FFFFFF",
    decimalPlaces: 0,
    color: (opacity = 1) =>
      `rgba(231, 111, 81, ${opacity})`,
    labelColor: (opacity = 1) =>
      `rgba(45, 55, 72, ${opacity})`,
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: COLORS.accentOrange,
    },
  };

  return (
    <ScrollView style={styles.container}>

      {/* 🔽 Dropdown */}
      <View style={styles.topBar}>
        <View style={{ flex: 1 }}>
          <DropDownPicker
            open={open}
            value={value}
            items={items}
            setOpen={setOpen}
            setValue={setValue}
            setItems={setItems}
            placeholder="Selecciona una guía"
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropdownContainer}
            textStyle={{ fontWeight: "600" }}
          />
        </View>

        <TouchableOpacity
          style={styles.downloadButton}
          onPress={descargarPDF}
        >
          <Ionicons name="download-outline" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* 🥧 Pie */}
      <ViewShot ref={pieRef} options={{ format: "png", quality: 1 }}>
        <View style={styles.card}>
          <Text style={styles.chartTitle}>
            Buenas vs Malas (Total)
          </Text>

          {hayEstadisticas ? (
            <PieChart
              data={pieData}
              width={screenWidth * 0.9}
              height={220}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
            />
          ) : (
            <Text style={styles.emptyText}>
              Esta guía aún no tiene estadísticas 📊
            </Text>
          )}
        </View>
      </ViewShot>

      {/* 📊 Barras */}
      <ViewShot ref={barRef} options={{ format: "png", quality: 1 }}>  
        <View style={styles.card}>
          <Text style={styles.chartTitle}>
            Buenas y Malas por Día
          </Text>

          {hayEstadisticas ? (
            <BarChart
              data={barData}
              width={screenWidth * 0.9}
              height={250}
              chartConfig={chartConfig}
              verticalLabelRotation={30}
              fromZero
            />
          ) : (
            <Text style={styles.emptyText}>
              No hay registros todavía
            </Text>
          )}
        </View>
      </ViewShot>

      {/* 📈 Línea */}
      <ViewShot ref={lineRef} options={{ format: "png", quality: 1 }}> 
      <View style={styles.card}>
          <Text style={styles.chartTitle}>
            Progreso de Buenas por Día
          </Text>

          {hayEstadisticas ? (
            <LineChart
              data={lineData}
              width={screenWidth * 0.9}
              height={220}
              chartConfig={chartConfig}
              bezier
            />
          ) : (
            <Text style={styles.emptyText}>
              Aún no hay progreso registrado
            </Text>
          )}
        </View>
      </ViewShot>

    </ScrollView>
  );
}

const COLORS = {
  background: "#EEF2F7",
  card: "#FFFFFF",
  primaryText: "#2D3748",
  accentOrange: "#E76F51",
  correct: "#22C55E",
  incorrect: "#EF4444",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 15,
    zIndex: 1000,
  },

  downloadButton: {
    width: 52,
    height: 52,
    backgroundColor: COLORS.accentOrange,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },

  title: {
    color: COLORS.primaryText,
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginVertical: 20,
  },

  dropdown: {
    flex: 1,
    borderRadius: 16,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
  },

  dropdownContainer: {
    borderRadius: 16,
    borderColor: "#E2E8F0",
  },

  card: {
    backgroundColor: COLORS.card,
    marginVertical: 12,
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },

  chartTitle: {
    color: COLORS.primaryText,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },
});