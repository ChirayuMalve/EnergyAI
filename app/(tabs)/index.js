import React, { useState, useEffect, useRef } from "react";
import {
  View, Text, StyleSheet, Dimensions, TouchableOpacity,
  ScrollView, Switch, Animated, StatusBar,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import { LinearGradient } from "expo-linear-gradient";
import * as Notifications from "expo-notifications";

const { width } = Dimensions.get("window");

// ─── THEMES ──────────────────────────────────────────────────────────────────
const THEMES = {
  cyber: {
    label: "Cyber Blue",
    gradient: ["#020617", "#0a1a2f", "#020617"],
    accent: "#00f5ff",
    ok: "#22c55e",
    warn: "#ff3b3b",
    card: "rgba(255,255,255,0.05)",
    chartColor: "#00f5ff",
  },
  solar: {
    label: "Solar Amber",
    gradient: ["#1a1200", "#2a1e00", "#1a1200"],
    accent: "#f59e0b",
    ok: "#84cc16",
    warn: "#ef4444",
    card: "rgba(255,220,100,0.07)",
    chartColor: "#f59e0b",
  },
  forest: {
    label: "Forest",
    gradient: ["#021208", "#0a2010", "#021208"],
    accent: "#22c55e",
    ok: "#4ade80",
    warn: "#f97316",
    card: "rgba(34,197,94,0.07)",
    chartColor: "#22c55e",
  },
  crimson: {
    label: "Crimson",
    gradient: ["#120000", "#200a0a", "#120000"],
    accent: "#ef4444",
    ok: "#22c55e",
    warn: "#f97316",
    card: "rgba(239,68,68,0.07)",
    chartColor: "#ef4444",
  },
  aurora: {
    label: "Aurora",
    gradient: ["#0d0820", "#180f2e", "#0d0820"],
    accent: "#a855f7",
    ok: "#34d399",
    warn: "#ec4899",
    card: "rgba(168,85,247,0.07)",
    chartColor: "#a855f7",
  },
};

export default function App() {
  const [themeKey, setThemeKey] = useState("cyber");
  const theme = THEMES[themeKey];

  const [rooms, setRooms] = useState([
    { name: "Class A", empty: false, light: false, score: 92 },
    { name: "Class B", empty: false, light: false, score: 88 },
    { name: "Class C", empty: false, light: false, score: 79 },
  ]);

  const [reports, setReports] = useState(0);
  const [data, setData] = useState([0.2, 0.5, 0.3, 0.7, 0.4, 0.6, 0.8]);
  const [alertLog, setAlertLog] = useState(["System started"]);
  const flashAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => { Notifications.requestPermissionsAsync(); }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      let wastageDetected = false;
      rooms.forEach((room) => {
        if (room.empty && room.light) wastageDetected = true;
      });

      if (wastageDetected) {
        sendNotification("Energy Wastage Detected!");
        addLog("Wastage detected — light on in empty room");
        Animated.sequence([
          Animated.timing(flashAnim, { toValue: 0.3, duration: 200, useNativeDriver: true }),
          Animated.timing(flashAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
        ]).start();
      }

      setData((p) => [...p.slice(1), parseFloat((Math.random()).toFixed(2))]);

      // Update scores dynamically
      setRooms((prev) =>
        prev.map((r) => ({
          ...r,
          score: r.empty && r.light
            ? Math.max(r.score - 2, 10)
            : Math.min(r.score + 1, 100),
        }))
      );
    }, 4000);

    return () => clearInterval(iv);
  }, [rooms]);

  async function sendNotification(msg) {
    await Notifications.scheduleNotificationAsync({
      content: { title: "Energy AI", body: msg },
      trigger: null,
    });
  }

  function addLog(msg) {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setAlertLog((prev) => [`${time} — ${msg}`, ...prev.slice(0, 9)]);
  }

  const toggle = (index, key) => {
    const updated = [...rooms];
    updated[index][key] = !updated[index][key];
    setRooms(updated);
    addLog(`${updated[index].name}: ${key} set to ${updated[index][key] ? "ON/YES" : "OFF/NO"}`);
  };

  const report = () => {
    setReports((p) => p + 1);
    addLog("User submitted a report");
  };

  const getStatus = (room) => {
    if (room.empty && room.light) return "⚠ WASTAGE";
    if (!room.empty && room.light) return "💡 IN USE";
    return "✅ NORMAL";
  };

  const getColor = (room) => {
    if (room.empty && room.light) return theme.warn;
    if (!room.empty && room.light) return theme.accent;
    return theme.ok;
  };

  const globalRisk = rooms.some((r) => r.empty && r.light);

  return (
    <LinearGradient colors={theme.gradient} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <Text style={[styles.title, { color: theme.accent }]}>⚡ Energy AI</Text>
        <Text style={styles.liveText}>🔄 Live Monitoring — {rooms.length} Rooms</Text>

        {/* THEME SWITCHER */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.themeRow}>
          {Object.entries(THEMES).map(([key, t]) => (
            <TouchableOpacity
              key={key}
              onPress={() => setThemeKey(key)}
              style={[
                styles.themeBtn,
                { borderColor: t.accent },
                themeKey === key && { backgroundColor: t.accent + "33" },
              ]}
            >
              <Text style={{ color: t.accent, fontWeight: "700", fontSize: 12 }}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* GLOBAL STATUS */}
        <Animated.View style={[styles.statusBox, { opacity: flashAnim }]}>
          <Text style={[styles.globalStatus, { color: globalRisk ? theme.warn : theme.ok }]}>
            {globalRisk ? "⚠ Risk Detected" : "✅ All Systems Normal"}
          </Text>
          <Text style={styles.alertText}>Reports filed: {reports}</Text>
        </Animated.View>

        {/* ROOM CARDS */}
        {rooms.map((room, i) => (
          <View key={i} style={[styles.card, { backgroundColor: theme.card }]}>
            <View style={styles.rowBetween}>
              <Text style={styles.roomName}>{room.name}</Text>
              <Text style={[styles.status, { color: getColor(room) }]}>{getStatus(room)}</Text>
            </View>

            <Text style={[styles.aiLabel, { color: theme.accent }]}>
              🤖 AI Prediction:{" "}
              <Text style={{ color: room.empty && room.light ? theme.warn : theme.ok }}>
                {room.empty && room.light ? "High Risk" : "Optimal"}
              </Text>
            </Text>

            {/* Energy Score Bar */}
            <View style={styles.scoreRow}>
              <Text style={styles.scoreLabel}>Efficiency: {room.score}%</Text>
            </View>
            <View style={styles.barBg}>
              <View
                style={[
                  styles.barFill,
                  {
                    width: `${room.score}%`,
                    backgroundColor: room.score > 60 ? theme.ok : theme.warn,
                  },
                ]}
              />
            </View>

            {/* Toggles */}
            <View style={styles.toggleRow}>
              <View style={styles.toggleItem}>
                <Text style={styles.toggleLabel}>Room Empty</Text>
                <Switch
                  value={room.empty}
                  onValueChange={() => toggle(i, "empty")}
                  trackColor={{ true: theme.warn, false: "#374151" }}
                  thumbColor={room.empty ? "#fff" : "#9ca3af"}
                />
              </View>
              <View style={styles.toggleItem}>
                <Text style={styles.toggleLabel}>Light ON</Text>
                <Switch
                  value={room.light}
                  onValueChange={() => toggle(i, "light")}
                  trackColor={{ true: theme.accent, false: "#374151" }}
                  thumbColor={room.light ? "#fff" : "#9ca3af"}
                />
              </View>
            </View>
          </View>
        ))}

        {/* REPORT BUTTON */}
        <TouchableOpacity
          style={[styles.reportBtn, { backgroundColor: theme.warn }]}
          onPress={report}
        >
          <Text style={styles.btnText}>Report Issue</Text>
        </TouchableOpacity>

        {/* ENERGY GRAPH */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={styles.label}>Energy Activity (Live)</Text>
          <LineChart
            data={{ labels: ["", "", "", "", "", "", ""], datasets: [{ data }] }}
            width={width - 40}
            height={180}
            chartConfig={{
              backgroundGradientFrom: "#020617",
              backgroundGradientTo: "#020617",
              color: () => theme.chartColor,
              labelColor: () => "#6b7280",
              propsForDots: { r: "4", strokeWidth: "2", stroke: theme.chartColor },
            }}
            bezier
            style={{ borderRadius: 12 }}
          />
        </View>

        {/* ALERT LOG */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={styles.label}>Alert Log</Text>
          {alertLog.map((entry, i) => (
            <Text key={i} style={styles.logEntry}>• {entry}</Text>
          ))}
        </View>

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 55 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 4 },
  liveText: { color: "#22c55e", fontSize: 13, marginBottom: 12 },
  themeRow: { marginBottom: 14 },
  themeBtn: {
    borderWidth: 1.5, borderRadius: 20, paddingHorizontal: 14,
    paddingVertical: 6, marginRight: 8,
  },
  statusBox: {
    backgroundColor: "rgba(255,255,255,0.06)", padding: 14,
    borderRadius: 12, marginBottom: 14,
  },
  globalStatus: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  alertText: { color: "#6b7280", fontSize: 12 },
  card: { padding: 16, borderRadius: 14, marginBottom: 12 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  roomName: { color: "#fff", fontSize: 16, fontWeight: "600" },
  status: { fontSize: 13, fontWeight: "bold" },
  aiLabel: { fontSize: 12, marginBottom: 8 },
  scoreRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  scoreLabel: { color: "#9ca3af", fontSize: 12 },
  barBg: { height: 6, backgroundColor: "#1f2937", borderRadius: 4, marginBottom: 12 },
  barFill: { height: 6, borderRadius: 4 },
  toggleRow: { flexDirection: "row", justifyContent: "space-between" },
  toggleItem: { alignItems: "center", gap: 4 },
  toggleLabel: { color: "#9ca3af", fontSize: 11 },
  reportBtn: { padding: 14, borderRadius: 12, alignItems: "center", marginBottom: 12 },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  label: { color: "#9ca3af", fontSize: 13, marginBottom: 10 },
  logEntry: { color: "#6b7280", fontSize: 12, paddingVertical: 3, borderBottomWidth: 0.5, borderBottomColor: "#1f2937" },
});