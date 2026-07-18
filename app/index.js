import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  StatusBar,
  Animated,
  ScrollView,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

function StatusDot({ color }) {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.6, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <View style={{ width: 14, height: 14, alignItems: "center", justifyContent: "center" }}>
      <Animated.View
        style={{
          position: "absolute",
          width: 14, height: 14, borderRadius: 7,
          backgroundColor: color, opacity: 0.25,
          transform: [{ scale: pulse }],
        }}
      />
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }} />
    </View>
  );
}

function AnimatedNumber({ value, color }) {
  const prev = useRef(value);
  const anim = useRef(new Animated.Value(0)).current;
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const from = prev.current;
    const to = value;
    anim.setValue(0);
    Animated.timing(anim, { toValue: 1, duration: 800, useNativeDriver: false }).start();
    const id = anim.addListener(({ value: v }) =>
      setDisplay(parseFloat((from + (to - from) * v).toFixed(1)))
    );
    prev.current = value;
    return () => anim.removeListener(id);
  }, [value]);

  return <Text style={[styles.bigNum, { color }]}>{display}</Text>;
}

export default function HomeScreen() {
  const [wastage, setWastage] = useState(0);
  const [dataPoints, setDataPoints] = useState([0.2, 0.6, 0.3, 0.8, 0.4, 0.7, 0.2]);
  const [energy, setEnergy] = useState(15.0);
  const [co2, setCo2] = useState(8.4);
  const [efficiency, setEfficiency] = useState(94);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      setWastage(Math.round(Math.random()));
      setDataPoints(p => [...p.slice(1), parseFloat(Math.random().toFixed(2))]);
      setEnergy(p => parseFloat((p + Math.random() * 0.3).toFixed(1)));
      setCo2(p => parseFloat((p + Math.random() * 0.1).toFixed(1)));
      setEfficiency(Math.floor(88 + Math.random() * 10));
    }, 2500);
    return () => clearInterval(iv);
  }, []);

  const SC = wastage ? "#ef4444" : "#22c55e";
  const barWidth = efficiency + "%";

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* HEADER */}
        <Animated.View
          style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
        >
          <View>
            <Text style={styles.headerSub}>Smart Monitoring</Text>
            <Text style={styles.headerTitle}>⚡ Energy AI</Text>
          </View>
          <View style={styles.liveBadge}>
            <StatusDot color="#ef4444" />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        </Animated.View>

        {/* STATUS CARD */}
        <Animated.View
          style={[
            styles.statusCard,
            { borderLeftColor: SC },
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <StatusDot color={SC} />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.statusLabel}>System Status</Text>
            <Text style={[styles.statusValue, { color: SC }]}>
              {wastage ? "⚠  Wastage Detected" : "✓  All Systems Normal"}
            </Text>
          </View>
        </Animated.View>

        {/* METRIC CARDS */}
        <View style={styles.metricsRow}>
          <View style={[styles.metricCard, { marginRight: 8 }]}>
            <Text style={styles.metricLabel}>Energy Saved</Text>
            <AnimatedNumber value={energy} color="#3b82f6" />
            <Text style={styles.metricUnit}>kWh</Text>
            <LinearGradient
              colors={["#3b82f6", "#3b82f600"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cardAccent}
            />
          </View>
          <View style={[styles.metricCard, { marginLeft: 8 }]}>
            <Text style={styles.metricLabel}>CO₂ Offset</Text>
            <AnimatedNumber value={co2} color="#f59e0b" />
            <Text style={styles.metricUnit}>kg</Text>
            <LinearGradient
              colors={["#f59e0b", "#f59e0b00"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cardAccent}
            />
          </View>
        </View>

        {/* GRAPH CARD */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={styles.cardTitle}>Activity Waveform</Text>
            <View style={styles.chip}>
              <Text style={styles.chipText}>Real-time</Text>
            </View>
          </View>
          <LineChart
            data={{
              labels: ["", "", "", "", "", "", ""],
              datasets: [{ data: dataPoints, strokeWidth: 2 }],
            }}
            width={width - 64}
            height={155}
            chartConfig={{
              backgroundGradientFrom: "#fff",
              backgroundGradientFromOpacity: 0,
              backgroundGradientTo: "#fff",
              backgroundGradientToOpacity: 0,
              color: (o = 1) => `rgba(59,130,246,${o})`,
              labelColor: () => "#e2e8f0",
              strokeWidth: 2,
              propsForDots: { r: "4", strokeWidth: "2", stroke: "#3b82f6", fill: "#fff" },
              propsForBackgroundLines: { stroke: "#f1f5f9" },
              fillShadowGradientFrom: "#3b82f6",
              fillShadowGradientTo: "#fff",
              fillShadowGradientFromOpacity: 0.15,
              fillShadowGradientToOpacity: 0,
            }}
            bezier
            withShadow
            style={{ borderRadius: 8, marginLeft: -10, marginTop: 8 }}
          />
        </View>

        {/* EFFICIENCY CARD */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={styles.cardTitle}>AI Efficiency Score</Text>
            <Text style={[styles.effNum, { color: "#7c3aed" }]}>{efficiency}%</Text>
          </View>
          <View style={styles.barTrack}>
            <LinearGradient
              colors={["#7c3aed", "#3b82f6"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.barFill, { width: barWidth }]}
            />
          </View>
          <View style={styles.barRow}>
            <Text style={styles.barLabel}>0%</Text>
            <Text style={[styles.barLabel, { color: "#7c3aed" }]}>Optimal ≥ 90%</Text>
            <Text style={styles.barLabel}>100%</Text>
          </View>
        </View>

        {/* STATS ROW */}
        <View style={styles.statsRow}>
          {[
            { label: "Active Nodes", value: "12", color: "#3b82f6" },
            { label: "Alerts", value: wastage ? "1" : "0", color: SC },
            { label: "Regions", value: "14", color: "#f59e0b" },
          ].map((s, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={[styles.statVal, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* FOOTER */}
        <Text style={styles.footer}>Energy AI  •  Secure  •  AES-256</Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FA" },
  scroll: { paddingHorizontal: 20, paddingTop: 54, paddingBottom: 36 },

  header: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 20,
  },
  headerSub: { fontSize: 11, color: "#94a3b8", letterSpacing: 0.5, marginBottom: 2 },
  headerTitle: { fontSize: 24, color: "#0f172a", fontWeight: "800" },
  liveBadge: {
    flexDirection: "row", alignItems: "center", gap: 7,
    backgroundColor: "#fef2f2", borderRadius: 20,
    paddingHorizontal: 13, paddingVertical: 7,
    borderWidth: 1, borderColor: "#fecaca",
  },
  liveText: { color: "#ef4444", fontSize: 11, fontWeight: "700", letterSpacing: 1 },

  statusCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 18,
    marginBottom: 16, flexDirection: "row", alignItems: "center",
    borderLeftWidth: 4,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  statusLabel: { fontSize: 11, color: "#94a3b8", marginBottom: 3 },
  statusValue: { fontSize: 15, fontWeight: "700" },

  metricsRow: { flexDirection: "row", marginBottom: 16 },
  metricCard: {
    flex: 1, backgroundColor: "#fff", borderRadius: 16,
    padding: 16, overflow: "hidden",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  metricLabel: { fontSize: 11, color: "#94a3b8", fontWeight: "600", marginBottom: 8 },
  bigNum: { fontSize: 28, fontWeight: "800" },
  metricUnit: { fontSize: 12, color: "#94a3b8", fontWeight: "600", marginTop: 2 },
  cardAccent: { position: "absolute", bottom: 0, left: 0, right: 0, height: 3 },

  card: {
    backgroundColor: "#fff", borderRadius: 16, padding: 18, marginBottom: 16,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  cardTop: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
  },
  cardTitle: { fontSize: 14, color: "#0f172a", fontWeight: "700" },
  chip: {
    backgroundColor: "#eff6ff", borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  chipText: { color: "#3b82f6", fontSize: 10, fontWeight: "700" },

  effNum: { fontSize: 22, fontWeight: "800" },
  barTrack: {
    height: 8, backgroundColor: "#f1f5f9", borderRadius: 4,
    marginTop: 14, overflow: "hidden",
  },
  barFill: { height: "100%", borderRadius: 4 },
  barRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  barLabel: { fontSize: 10, color: "#94a3b8", fontWeight: "600" },

  statsRow: {
    backgroundColor: "#fff", borderRadius: 16, padding: 18, marginBottom: 20,
    flexDirection: "row", justifyContent: "space-around",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  statItem: { alignItems: "center", gap: 4 },
  statVal: { fontSize: 22, fontWeight: "800" },
  statLabel: { fontSize: 10, color: "#94a3b8", fontWeight: "600" },

  footer: { textAlign: "center", fontSize: 10, color: "#cbd5e1", letterSpacing: 1 },
});