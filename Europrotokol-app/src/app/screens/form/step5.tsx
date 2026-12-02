import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import * as DocumentPicker from "expo-document-picker";
import SignatureScreen from "react-native-signature-canvas";

export default function Step5() {
  const router = useRouter();

  const [mode, setMode] = useState<"upload" | "draw">("upload");
  const [selectedFile, setSelectedFile] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [drawnSchema, setDrawnSchema] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleSelectFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedFile(result.assets[0]);
        setDrawnSchema(null);
      }
    } catch (err) {
      console.error("Помилка вибору файлу:", err);
    }
  };

  const handleSignatureOK = (signatureBase64: string) => {
    setDrawnSchema(signatureBase64);
    setSelectedFile(null);
  };

  const handleNext = () => {
    const hasSchema =
      mode === "upload" ? selectedFile !== null : drawnSchema !== null;

    if (!hasSchema) {
      Alert.alert(
        "Додайте схему ДТП",
        "Завантажте файл або намалюйте та збережіть схему перед продовженням."
      );
      return;
    }

    router.push("/screens/form/success");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        scrollEnabled={!isDrawing}
      >
        <Text style={styles.title} accessibilityRole="header">
          Схема ДТП
        </Text>
        <Text style={styles.description}>
          Завантажте фото схеми ДТП або намалюйте її пальцем на екрані.
        </Text>

        <View style={styles.tabContainer}>
          <Pressable
            style={[styles.tab, mode === "upload" && styles.tabActive]}
            onPress={() => setMode("upload")}
          >
            <Text style={[styles.tabText, mode === "upload" && styles.tabTextActive]}>
              Завантажити файл
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tab, mode === "draw" && styles.tabActive]}
            onPress={() => setMode("draw")}
          >
            <Text style={[styles.tabText, mode === "draw" && styles.tabTextActive]}>
              Намалювати схему
            </Text>
          </Pressable>
        </View>

        {mode === "upload" ? (
          <View style={styles.wrapper}>
            <Pressable
              onPress={handleSelectFile}
              style={({ pressed }) => [
                styles.uploadBox,
                pressed && { opacity: 0.7 },
                selectedFile && styles.uploadBoxSuccess,
              ]}
            >
              {selectedFile ? (
                <View style={styles.contentCenter}>
                  <Text style={styles.icon}>📄</Text>
                  <Text style={styles.fileName} numberOfLines={2}>
                    {selectedFile.name}
                  </Text>
                  <Text style={styles.changeText}>Натисніть, щоб змінити файл</Text>
                </View>
              ) : (
                <View style={styles.contentCenter}>
                  <Text style={styles.plusIcon}>+</Text>
                  <Text style={styles.titleText}>Завантажити файл</Text>
                  <Text style={styles.subText}>Натисніть на рамку для вибору</Text>
                </View>
              )}
            </Pressable>
          </View>
        ) : (
          <View style={styles.canvasWrapper}>
            <View style={styles.canvasContainer}>
              <SignatureScreen
                onBegin={() => setIsDrawing(true)}
                onEnd={() => setIsDrawing(false)}
                onOK={handleSignatureOK}
                onClear={() => setDrawnSchema(null)}
                onEmpty={() =>
                  Alert.alert("Порожня схема", "Спочатку намалюйте схему ДТП.")
                }
                descriptionText=""
                clearText="Очистити"
                confirmText="Зберегти схему"
                webStyle={`
                  .m-signature-pad { box-shadow: none; border: none; }
                  .m-signature-pad--body { border: 1px dashed #2563EB; border-radius: 12px; }
                  .m-signature-pad--footer { display: flex; justify-content: space-between; margin-top: 10px; }
                  .button { background-color: #2563EB; color: #FFF; border-radius: 8px; padding: 8px 16px; font-size: 14px; }
                  .button.clear { background-color: #6B7280; }
                `}
              />
            </View>

            {drawnSchema && (
              <Text style={styles.savedBadge}>✅ Схему збережено!</Text>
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
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: "#FFFFFF",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4B5563",
  },
  tabTextActive: {
    color: "#2563EB",
  },
  wrapper: {
    alignItems: "center",
    marginVertical: 15,
  },
  uploadBox: {
    width: 180,
    height: 180,
    borderWidth: 2,
    borderColor: "#007AFF",
    borderStyle: "dashed",
    borderRadius: 16,
    backgroundColor: "#F4F8FF",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  uploadBoxSuccess: {
    borderColor: "#34C759",
    backgroundColor: "#F2FBF4",
    borderStyle: "solid",
  },
  contentCenter: {
    alignItems: "center",
  },
  plusIcon: {
    fontSize: 36,
    color: "#007AFF",
    marginBottom: 8,
    fontWeight: "300",
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
  titleText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#007AFF",
    textAlign: "center",
  },
  subText: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    marginTop: 4,
  },
  fileName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
    textAlign: "center",
  },
  changeText: {
    fontSize: 11,
    color: "#34C759",
    marginTop: 6,
    textAlign: "center",
  },
  canvasWrapper: {
    alignItems: "center",
  },
  canvasContainer: {
    width: "100%",
    height: 320,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    overflow: "hidden",
    padding: 8,
  },
  savedBadge: {
    marginTop: 10,
    color: "#16A34A",
    fontWeight: "600",
    fontSize: 15,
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
