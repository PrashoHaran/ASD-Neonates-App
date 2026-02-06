import { StyleSheet, View } from "react-native";
import { Button, Card, Text } from "react-native-paper";

export default function ResultsScreen({ route, navigation }) {
  const { questionnaire, behaviorText } = route.params;

  // Temporary mock output (later replace with backend response)
  const finalRisk = "MEDIUM";
  const questionnaireScore = 61.0;
  const behaviorLabel = "Poor Repertoire (PR)";
  const confidence = 0.78;

  const recommendations = [
    "Increase supervised tummy-time and gentle motor play",
    "Encourage face-to-face interaction and vocal engagement",
    "Monitor developmental milestones regularly",
    "Consider consulting a pediatric healthcare professional if concerns persist",
  ];

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>
        Result
      </Text>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.riskText}>Final Risk: {finalRisk}</Text>
          <Text style={styles.meta}>
            Questionnaire Score: {questionnaireScore}%
          </Text>
          <Text style={styles.meta}>
            Behavior Class: {behaviorLabel} ({confidence})
          </Text>

          <Text style={styles.section}>Recommendations</Text>
          {recommendations.map((r, idx) => (
            <Text key={idx} style={styles.bullet}>
              • {r}
            </Text>
          ))}

          <Button
            mode="outlined"
            onPress={() => navigation.navigate("Dashboard")}
            style={styles.btn}
          >
            Back to Dashboard
          </Button>
        </Card.Content>
      </Card>

      <Text style={styles.smallNote}>
        Note: This is a research support tool, not a medical diagnosis.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontWeight: "700", marginTop: 10, marginBottom: 10 },
  card: { borderRadius: 16 },
  riskText: { fontSize: 22, fontWeight: "800", marginBottom: 6 },
  meta: { opacity: 0.8, marginBottom: 4 },
  section: { marginTop: 14, fontWeight: "700", fontSize: 16 },
  bullet: { marginTop: 6 },
  btn: { marginTop: 16, borderRadius: 12 },
  smallNote: { marginTop: 12, opacity: 0.65 },
});
