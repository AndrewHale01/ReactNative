import { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";

export default function Step2() {
  const router = useRouter();
  const [eventDate, setEventDate] = useState(new Date());
  const [pickerMode, setPickerMode] = useState<"date" | "time" | null>(null);

  const handlePickerChange = (
    _event: DateTimePickerEvent,
    selectedDate?: Date
  ) => {
    if (Platform.OS === "android") {
      setPickerMode(null);
    }

    if (selectedDate) {
      setEventDate(selectedDate);
    }
  };

  const handleNext = () => {
    router.push("/screens/form/step3");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.title} accessibilityRole="header">
          Оберіть дату та час події
        </Text>
        <Text style={styles.description}>
          Вкажіть, коли сталася дорожньо-транспортна пригода.
        </Text>

        <View style={styles.dateTimeRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() => setPickerMode("date")}
            style={styles.dateTimeButton}
          >
            <Text style={styles.fieldLabel}>Дата</Text>
            <Text style={styles.fieldValue}>
              {eventDate.toLocaleDateString("uk-UA")}
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => setPickerMode("time")}
            style={styles.dateTimeButton}
          >
            <Text style={styles.fieldLabel}>Час</Text>
            <Text style={styles.fieldValue}>
              {eventDate.toLocaleTimeString("uk-UA", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
          </Pressable>
        </View>

        {pickerMode !== null && (
          <View style={styles.pickerContainer}>
            <DateTimePicker
              value={eventDate}
              mode={pickerMode}
              display={Platform.OS === "ios" ? "spinner" : "default"}
              is24Hour
              onChange={handlePickerChange}
            />
            {Platform.OS === "ios" && (
              <Pressable
                accessibilityRole="button"
                onPress={() => setPickerMode(null)}
                style={styles.pickerDoneButton}
              >
                <Text style={styles.pickerDoneText}>Готово</Text>
              </Pressable>
            )}
          </View>
        )}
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
    paddingBottom: 16,
  },
  title: {
    marginBottom: 8,
    color: "#111827",
    fontSize: 22,
    fontWeight: "700",
  },
  description: {
    marginBottom: 24,
    color: "#4B5563",
    fontSize: 16,
    lineHeight: 23,
  },
  dateTimeRow: {
    flexDirection: "row",
    gap: 12,
  },
  dateTimeButton: {
    flex: 1,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  fieldLabel: {
    marginBottom: 8,
    color: "#6B7280",
    fontSize: 14,
  },
  fieldValue: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "600",
  },
  pickerContainer: {
    marginTop: 16,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  pickerDoneButton: {
    alignSelf: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  pickerDoneText: {
    color: "#2563EB",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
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
