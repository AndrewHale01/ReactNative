import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import BouncyCheckbox from "react-native-bouncy-checkbox";

const checklistItems = [
  { id: "participants", text: "В ДТП приймають участь тільки 2 учасники" },
  {
    id: "vehiclesOnly",
    text: "Пошкоджені тільки автомобілі, інше майно не пошкоджено",
  },
  { id: "noInjuries", text: "Немає травмованих або загиблих" },
  {
    id: "noAlcohol",
    text: "Водії не вживали алкоголь або наркотичні речовини",
  },
  {
    id: "noMedication",
    text: "Водії не вживали лікарські засоби (препарати), що знижують увагу та швидкість реакції",
  },
  { id: "insurance", text: "Водії мають діючі поліси ОСЦПВ" },
  {
    id: "agreement",
    text: "Водії дійшли згоди щодо обставин ДТП",
  },
  {
    id: "phones",
    text: "Водії мають при собі справні мобільні телефони",
  },
  { id: "noTrailers", text: "Автомобілі без причепів" },
] as const;

type ChecklistId = (typeof checklistItems)[number]["id"];
type ChecklistState = Record<ChecklistId, boolean>;

export default function Step1() {
  const router = useRouter();
  const [checkedItems, setCheckedItems] = useState<ChecklistState>({
    participants: false,
    vehiclesOnly: false,
    noInjuries: false,
    noAlcohol: false,
    noMedication: false,
    insurance: false,
    agreement: false,
    phones: false,
    noTrailers: false,
  });

  const handleNext = () => {
    router.push("/screens/form/step2");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.message}>
          Європротокол заповнюється учасниками ДТП в одному екземплярі на
          будь-якому мобільному пристрої з камерою та виходом в Інтернет.
        </Text>

        <View style={styles.checklist}>
          {checklistItems.map((item) => (
            <View key={item.id} style={styles.checklistItem}>
              <BouncyCheckbox
                size={26}
                isChecked={checkedItems[item.id]}
                useBuiltInState={false}
                text={item.text}
                textStyle={styles.checkboxText}
                fillColor="#2563EB"
                unFillColor="#FFFFFF"
                iconStyle={styles.checkboxIcon}
                onPress={() => {
                  setCheckedItems((previous) => ({
                    ...previous,
                    [item.id]: !previous[item.id],
                  }));
                }}
              />
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.buttonRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[styles.actionButton, styles.backButton]}
        >
          <Text style={styles.backButtonText}>Назад</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={handleNext}
          style={[styles.actionButton, styles.nextButton]}
        >
          <Text style={styles.nextButtonText}>Далі</Text>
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
  message: {
    marginBottom: 20,
    color: "#000000",
    fontSize: 16,
    textAlign: "left",
    lineHeight: 23,
  },
  checklist: {
    gap: 12,
  },
  checklistItem: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  checkboxText: {
    color: "#111827",
    fontSize: 15,
    textDecorationLine: "none",
  },
  checkboxIcon: {
    borderColor: "#6B7280",
    borderWidth: 2,
  },
  buttonRow: {
    flexDirection: "row",
    width: "100%",
    gap: 12,
    marginTop: 24,
  },
  actionButton: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  backButton: {
    backgroundColor: "#6B7280",
  },
  nextButton: {
    backgroundColor: "#2563EB",
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
