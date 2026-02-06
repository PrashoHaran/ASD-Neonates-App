import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Text, Button, Card, SegmentedButtons, Switch, TextInput } from "react-native-paper";

export default function QuestionnaireScreen({ navigation }) {
  const [smoking, setSmoking] = useState("none");
  const [stress, setStress] = useState("5");      // keep as string, parse later
  const [sleepHours, setSleepHours] = useState("8");
  const [nutrition, setNutrition] = useState("good");
  const [gd, setGd] = useState(false);
  const [ht, setHt] = useState(false);

  const onNext = () => {
    const questionnaire = {
      smoking,
      stress_level: Number(stress),
      sleep_hours: Number(sleepHours),
      nutrition,
      gestational_diabetes: gd,
      hypertension: ht
    };

    navigation.navigate("BehaviorInput", { questionnaire });
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>Maternal Questionnaire</Text>
      <Text style={styles.subtitle}>Third trimester risk factors</Text>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.label}>Smoking</Text>
          <SegmentedButtons
            value={smoking}
            onValueChange={setSmoking}
            buttons={[
              { value: "none", label: "None" },
              { value: "monthly", label: "Monthly" },
              { value: "weekly", label: "Weekly" },
              { value: "daily", label: "Daily" },
            ]}
          />

          <Text style={styles.label}>Stress Level (1–10)</Text>
          <TextInput
            mode="outlined"
            value={stress}
            onChangeText={setStress}
            keyboardType="numeric"
            placeholder="Enter 1 to 10"
            style={styles.input}
          />

          <Text style={styles.label}>Sleep Hours</Text>
          <TextInput
            mode="outlined"
            value={sleepHours}
            onChangeText={setSleepHours}
            keyboardType="numeric"
            placeholder="e.g., 7"
            style={styles.input}
          />

          <Text style={styles.label}>Nutrition</Text>
          <SegmentedButtons
            value={nutrition}
            onValueChange={setNutrition}
            buttons={[
              { value: "good", label: "Good" },
              { value: "moderate", label: "Moderate" },
              { value: "poor", label: "Poor" },
            ]}
          />

          <View style={styles.row}>
            <Text style={styles.rowText}>Gestational Diabetes</Text>
            <Switch value={gd} onValueChange={setGd} />
          </View>

          <View style={styles.row}>
            <Text style={styles.rowText}>Hypertension / Preeclampsia</Text>
            <Switch value={ht} onValueChange={setHt} />
          </View>

          <Button mode="contained" onPress={onNext} style={styles.btn}>
            Next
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
  label: { marginTop: 12, marginBottom: 6, fontWeight: "600" },
  input: { marginTop: 6 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12 },
  rowText: { fontWeight: "600" },
  btn: { marginTop: 16, borderRadius: 12 }
});
