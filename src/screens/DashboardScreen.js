import React, { useMemo, useState } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import { Text, Card, Button, Avatar, Chip } from "react-native-paper";

export default function DashboardScreen({ navigation }) {
  // For now mock data (later load from backend or local storage)
  const [recent] = useState([
    { id: "1", title: "Submission 1", risk: "LOW" },
    { id: "2", title: "Submission 2", risk: "LOW" },
    { id: "3", title: "Submission 3", risk: "MEDIUM" },
  ]);

  const counts = useMemo(() => {
    const submissions = recent.length;
    const alerts = recent.filter(r => r.risk !== "LOW").length;
    return { submissions, alerts };
  }, [recent]);

  const riskColor = (risk) => {
    // Paper Chip color is limited; keep simple
    if (risk === "HIGH") return "High";
    if (risk === "MEDIUM") return "Medium";
    return "Low";
  };

  const onStartQuestion = () => navigation.navigate("Questionnaire");
  const onUploadVideo = () => navigation.navigate("BehaviorInput"); // keeping your “Upload video” button as behavior input (text proxy)

  const renderItem = ({ item }) => (
    <Card style={styles.recentCard}>
      <Card.Content style={styles.recentRow}>
        <View>
          <Text style={styles.recentTitle}>{item.title}</Text>
          <Text style={styles.recentSub}>Risk {riskColor(item.risk)}</Text>
        </View>
        <Button mode="contained-tonal" onPress={() => navigation.navigate("Results")}>
          View
        </Button>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Text variant="titleLarge" style={styles.header}>ASD Early- Risk</Text>

      <View style={styles.profileWrap}>
        <Avatar.Icon size={92} icon="account" style={styles.avatar} />
      </View>

      <View style={styles.statRow}>
        <Card style={styles.statCard}>
          <Card.Content style={styles.statContent}>
            <Text style={styles.statLabel}>Submission</Text>
            <Text style={styles.statValue}>{counts.submissions}</Text>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content style={styles.statContent}>
            <Text style={styles.statLabel}>Alert</Text>
            <Text style={styles.statValue}>{counts.alerts}</Text>
          </Card.Content>
        </Card>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsRow}>
        <Button mode="contained" style={styles.actionBtn} onPress={onStartQuestion}>
          Start Question
        </Button>
        <Button mode="contained" style={styles.actionBtn} onPress={onUploadVideo}>
          Upload video
        </Button>
      </View>

      <Text style={styles.sectionTitle}>Recent Result</Text>
      <FlatList
        data={recent}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: {
    textAlign: "center",
    marginTop: 12,
    marginBottom: 10,
    fontWeight: "700",
  },
  profileWrap: { alignItems: "center", marginVertical: 10 },
  avatar: { borderRadius: 46 },

  statRow: { flexDirection: "row", gap: 12, marginBottom: 12 },
  statCard: { flex: 1, borderRadius: 16 },
  statContent: { alignItems: "center", paddingVertical: 14 },
  statLabel: { opacity: 0.7 },
  statValue: { fontSize: 22, fontWeight: "800", marginTop: 6 },

  sectionTitle: { marginTop: 10, marginBottom: 8, fontWeight: "700" },

  actionsRow: { flexDirection: "row", gap: 10, marginBottom: 6 },
  actionBtn: { flex: 1, borderRadius: 12 },

  recentCard: { borderRadius: 16, marginBottom: 10 },
  recentRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  recentTitle: { fontWeight: "700" },
  recentSub: { marginTop: 4, opacity: 0.75 },
});
