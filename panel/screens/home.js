import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  ScrollView,
} from "react-native";
import { getDatabase, ref, onValue } from "firebase/database";
import { auth } from "../utils/firebaseConfig";
import { BarChart, PieChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function Home({ navigation }) {
  const [usuariosCount, setUsuariosCount] = useState(0);
  const [guiasCount, setGuiasCount] = useState(0);
  const [preguntasPorUsuario, setPreguntasPorUsuario] = useState([]);
  const [totalBuenas, setTotalBuenas] = useState(0);
  const [totalMalas, setTotalMalas] = useState(0);
  const [misGuias, setMisGuias] = useState([]);

  const db = getDatabase();

  useEffect(() => {
    const usersRef = ref(db, "users");

    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) return;

      const usersIds = Object.keys(data);
      setUsuariosCount(usersIds.length);

      let totalGuiasGlobal = 0;
      let totalBuenasGlobal = 0;
      let totalMalasGlobal = 0;

      const preguntasData = [];

      usersIds.forEach((uid) => {
        const user = data[uid];
        const nombre = user.nombre || "Sin nombre";

        let preguntasUsuario = 0;

        if (user.guias) {
          const guiasIds = Object.keys(user.guias);
          totalGuiasGlobal += guiasIds.length;

          guiasIds.forEach((guiaId) => {
            const guia = user.guias[guiaId];

            // 🔹 Contar preguntas (si existen)
            if (guia.preguntas) {
              preguntasUsuario += Object.keys(guia.preguntas).length;
            }

            // 🔹 Contar estadísticas
            if (guia.estadisticas) {
              Object.values(guia.estadisticas).forEach((dia) => {
                totalBuenasGlobal += dia.buenas || 0;
                totalMalasGlobal += dia.malas || 0;
              });
            }
          });
        }

        preguntasData.push({
          nombre,
          preguntas: preguntasUsuario,
        });
      });

      setGuiasCount(totalGuiasGlobal);
      setPreguntasPorUsuario(preguntasData);
      setTotalBuenas(totalBuenasGlobal);
      setTotalMalas(totalMalasGlobal);

      // 🔹 MIS GUÍAS
      const uidActual = auth.currentUser?.uid;
      if (data[uidActual]?.guias) {
        const lista = Object.keys(data[uidActual].guias).map((id) => ({
          id,
          ...data[uidActual].guias[id],
        }));
        setMisGuias(lista);
      } else {
        setMisGuias([]);
      }
    });
  }, []);

  const totalPreguntas = preguntasPorUsuario.reduce(
    (acc, user) => acc + user.preguntas,
    0
  );

  const chartConfig = {
    backgroundGradientFrom: "#FFFFFF",
    backgroundGradientTo: "#FFFFFF",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(231, 111, 81, ${opacity})`, // naranja
    labelColor: () => "#4A5568",
    propsForBackgroundLines: {
      stroke: "#E2E8F0",
    },
  };

  const barData = {
    labels: preguntasPorUsuario.map((u) => u.nombre),
    datasets: [
      {
        data: preguntasPorUsuario.map((u) => u.preguntas),
      },
    ],
  };

  const pieData = [
  {
    name: "Buenas",
    population: totalBuenas,
    color: "#2E7D5B",
    legendFontColor: "#2D3748",
    legendFontSize: 14,
  },
  {
    name: "Malas",
    population: totalMalas,
    color: "#D64545",
    legendFontColor: "#2D3748",
    legendFontSize: 14,
  },
];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📊 Dashboard General</Text>

      <Text style={styles.stat}>👥 Usuarios: {usuariosCount}</Text>
      <Text style={styles.stat}>📚 Guías: {guiasCount}</Text>
      <Text style={styles.stat}>❓ Preguntas: {totalPreguntas}</Text>

      {preguntasPorUsuario.length > 0 && (
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Preguntas por Usuario</Text>
          <BarChart
            data={barData}
            width={screenWidth * 0.95}
            height={220}
            chartConfig={chartConfig}
            fromZero
            verticalLabelRotation={30}
          />
        </View>
      )}

      {(totalBuenas > 0 || totalMalas > 0) && (
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Buenas vs Malas Global</Text>
          <PieChart
            data={pieData}
            width={screenWidth * 0.95}
            height={220}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
          />
        </View>
      )}

      <Text style={[styles.title, { marginTop: 30 }]}>📚 Mis Guías</Text>

      <FlatList
        data={misGuias}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("study", { guia: item })
            }
          >
            <Text style={styles.guiaNombre}>{item.nombre}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No tienes guías aún</Text>
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2F7",
    padding: 22,
  },

  title: {
    color: "#2D3748",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 18,
  },

  stat: {
    color: "#4A5568",
    fontSize: 16,
    marginBottom: 6,
    fontWeight: "600",
  },

  chartCard: {
    marginTop: 28,
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },

  chartTitle: {
    color: "#2D3748",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  guiaNombre: {
    color: "#E76F51",
    fontSize: 18,
    fontWeight: "800",
  },

  empty: {
    color: "#718096",
    textAlign: "center",
    marginTop: 20,
    fontWeight: "600",
  },
});