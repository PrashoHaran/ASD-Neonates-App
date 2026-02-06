import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Text, TextInput, Button, Card } from "react-native-paper";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = () => {
  navigation.replace("Dashboard");
};

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>ASD Neonates</Text>
      <Text style={styles.subtitle}>Early risk screening support</Text>

      <Card style={styles.card}>
        <Card.Content>
          <TextInput
            label="Email"
            mode="outlined"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
          />
          <TextInput
            label="Password"
            mode="outlined"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />

          <Button mode="contained" onPress={onLogin} style={styles.btn}>
            Login
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, justifyContent: "center" },
  title: { fontWeight: "700" },
  subtitle: { marginBottom: 14, opacity: 0.7 },
  card: { borderRadius: 16 },
  input: { marginBottom: 12 },
  btn: { marginTop: 6, borderRadius: 12 }
});
