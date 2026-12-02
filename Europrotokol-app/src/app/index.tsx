import { Pressable, Text, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  const handleStart = () => {
    router.push("/screens/form/step1");
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.h1} accessibilityRole="header">
          Europrotokol
        </Text>
      </View>
      <View style={styles.content}>
        <Pressable
          accessibilityRole="button"
          onPress={handleStart}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Оформити протокол</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  header: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  h1: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    alignSelf: "center",
  },
  content: {
    paddingHorizontal: 24,
  },
  button: {
    backgroundColor: "yellow",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignSelf: "center",
    width: "100%",
    maxWidth: 320,
    alignItems: "center",
    marginTop: 80,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#000000",
    fontSize: 16,
    fontWeight: "600",
  },
});
