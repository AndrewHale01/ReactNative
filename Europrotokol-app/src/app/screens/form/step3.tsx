import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";

type Participant = {
  fullName: string;
  birthDate: string;
  phone: string;
  carNumber: string;
  taxNumber: string;
};

const participantFields: {
  key: keyof Participant;
  label: string;
  keyboardType?: "default" | "numeric" | "phone-pad";
}[] = [
  {
    key: "fullName",
    label: "Прізвище, ім'я та по батькові",
  },
  {
    key: "birthDate",
    label: "Дата народження",
    keyboardType: "numeric",
  },
  {
    key: "phone",
    label: "Номер телефону",
    keyboardType: "phone-pad",
  },
  {
    key: "carNumber",
    label: "Номер авто",
  },
  {
    key: "taxNumber",
    label: "Ідентифікаційний код чи ЄДРПОУ",
    keyboardType: "numeric",
  },
];

const createEmptyParticipant = (): Participant => ({
  fullName: "",
  birthDate: "",
  phone: "",
  carNumber: "",
  taxNumber: "",
});

export default function Step3() {
  const router = useRouter();
  const [participants, setParticipants] = useState<Participant[]>([
    createEmptyParticipant(),
    createEmptyParticipant(),
  ]);

  const updateParticipant = (
    index: number,
    field: keyof Participant,
    value: string
  ) => {
    setParticipants((currentParticipants) =>
      currentParticipants.map((participant, participantIndex) =>
        participantIndex === index
          ? { ...participant, [field]: value }
          : participant
      )
    );
  };

  const handleNext = () => {
    router.push("/screens/form/step4");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title} accessibilityRole="header">
          Інформація про учасників ДТП
        </Text>
        <Text style={styles.description}>
          Вкажіть, хто є учасниками дорожньо-транспортної пригоди.
        </Text>

        {participants.map((participant, index) => (
          <View key={index} style={styles.participantCard}>
            <Text style={styles.participantTitle}>
              {index + 1}-й учасник
            </Text>

            {participantFields.map((field) => (
              <View key={field.key} style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>{field.label}</Text>
                <TextInput
                  accessibilityLabel={field.label}
                  style={styles.input}
                  value={participant[field.key]}
                  onChangeText={(value) =>
                    updateParticipant(index, field.key, value)
                  }
                  keyboardType={field.keyboardType}
                  placeholder={field.label}
                />
              </View>
            ))}
          </View>
        ))}
      </ScrollView>

      <View style={styles.buttonRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[styles.actionButton, styles.backButton]}
        >
          <Text style={styles.actionButtonText}>Назад</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={handleNext}
          style={[styles.actionButton, styles.nextButton]}
        >
          <Text style={styles.actionButtonText}>Далі</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    backgroundColor: "#F3F4F6",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    gap: 16,
    paddingBottom: 16,
  },
  title: {
    color: "#111827",
    fontSize: 22,
    fontWeight: "700",
  },
  description: {
    color: "#4B5563",
    fontSize: 16,
    lineHeight: 23,
  },
  participantCard: {
    gap: 14,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  participantTitle: {
    color: "#111827",
    fontSize: 18,
    fontWeight: "600",
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    color: "#4B5563",
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    color: "#111827",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButton: {
    backgroundColor: "#6B7280",
  },
  nextButton: {
    backgroundColor: "#2563EB",
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
