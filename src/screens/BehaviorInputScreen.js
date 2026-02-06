import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Text, Card, TextInput, Button } from "react-native-paper";

export default function BehaviorInputScreen({ route, navigation }) {
  const { questionnaire } = route.params;
  const [behaviorText, setBehaviorText] = useState("");

  const onPredict = async () => {
    // For now just pass to Results (later call backend API)
    navigation.navigate("Results", { questionnaire, behaviorText });
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>Behavior Input</Text>
      <Text style={styles.subtitle}>Describe the newborn movements</Text>

      <Card style={styles.card}>
        <Card.Content>
          <TextInput
            label="Behavior Description"
            mode="outlined"
            value={behaviorText}
            onChangeText={setBehaviorText}
            placeholder="e.g., baby is very still with long inactivity periods..."
            multiline
            numberOfLines={6}
            style={styles.input}
          />

          <Button mode="contained" onPress={onPredict} style={styles.btn}>
            Get Result
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontWeight: "700", marginTop: 10 },
  subtitle: { opacity: 0.7, marginBottom: 12 },
  card: { borderRadius: 16 },
  input: { marginTop: 6 },
  btn: { marginTop: 16, borderRadius: 12 }
});
