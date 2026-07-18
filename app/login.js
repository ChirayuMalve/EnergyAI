import { View, TextInput, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const router = useRouter();

  const login = () => {
    const u = user.trim().toLowerCase();
    const p = pass.trim();

    if (u === "admin" && p === "1234") {
      router.replace("/(tabs)");
    } else {
      alert("Wrong credentials");
    }
  };

  return (
    <LinearGradient colors={["#0f172a", "#020617"]} style={styles.container}>
      
      <Text style={styles.title}>⚡ Energy AI</Text>
      <Text style={styles.subtitle}>Smart Energy Monitoring</Text>

      <View style={styles.card}>
        <TextInput
          placeholder="Username"
          placeholderTextColor="#888"
          onChangeText={setUser}
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          onChangeText={setPass}
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={login}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>
      </View>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 32,
    color: "#00f5ff",
    textAlign: "center",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#aaa",
    textAlign: "center",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 20,
    borderRadius: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#333",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    color: "#fff",
  },

  button: {
    backgroundColor: "#00f5ff",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  btnText: {
    color: "#000",
    fontWeight: "bold",
  },
});