import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import * as Location from "expo-location";
import MapView, { Marker, type Region } from "react-native-maps";

type MapPoint = {
  latitude: number;
  longitude: number;
};

const initialRegion: Region = {
  latitude: 50.4501,
  longitude: 30.5234,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function Step4() {
  const router = useRouter();
  const mapRef = useRef<MapView>(null);
  const [address, setAddress] = useState("");
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [hasLocationPermission, setHasLocationPermission] = useState(false);

  const selectPoint = (point: MapPoint) => {
    setSelectedPoint(point);
    setLocationError(null);
  };

  const handleUseCurrentLocation = async () => {
    setIsLocating(true);
    setLocationError(null);

    try {
      const permission = await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        setHasLocationPermission(false);
        setLocationError(
          "Немає дозволу на геолокацію. Дозвольте доступ у налаштуваннях пристрою або виберіть точку на карті."
        );
        return;
      }

      setHasLocationPermission(true);
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const point = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      selectPoint(point);
      mapRef.current?.animateToRegion(
        {
          ...point,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        500
      );
    } catch (error) {
      console.error("Could not get current location:", error);
      setLocationError(
        "Не вдалося отримати геолокацію. Перевірте налаштування GPS або виберіть точку на карті."
      );
    } finally {
      setIsLocating(false);
    }
  };

  const handleNext = () => {
    router.push("/screens/form/step5");
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title} accessibilityRole="header">
          Адреса та місце події
        </Text>
        <Text style={styles.description}>
          Введіть адресу або виберіть точку на карті. Можна також визначити
          поточне місцезнаходження.
        </Text>

        <TextInput
          accessibilityLabel="Адреса місця ДТП"
          style={styles.input}
          placeholder="Введіть адресу"
          value={address}
          onChangeText={setAddress}
        />

        <View style={styles.mapSection}>
          <MapView
            ref={mapRef}
            style={styles.map}
            initialRegion={initialRegion}
            onPress={(event) => selectPoint(event.nativeEvent.coordinate)}
            showsUserLocation={hasLocationPermission}
            showsMyLocationButton={false}
          >
            {selectedPoint && (
              <Marker
                coordinate={selectedPoint}
                title="Місце ДТП"
                description="Перетягніть маркер, щоб змінити точку"
                draggable
                onDragEnd={(event) =>
                  selectPoint(event.nativeEvent.coordinate)
                }
              />
            )}
          </MapView>

          <Pressable
            accessibilityRole="button"
            disabled={isLocating}
            onPress={handleUseCurrentLocation}
            style={[
              styles.locationButton,
              isLocating && styles.locationButtonDisabled,
            ]}
          >
            {isLocating ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.locationButtonText}>
                Моє місцезнаходження
              </Text>
            )}
          </Pressable>
        </View>

        {locationError && (
          <Text style={styles.errorText}>{locationError}</Text>
        )}

        {selectedPoint && (
          <Text style={styles.coordinates}>
            Обрана точка: {selectedPoint.latitude.toFixed(5)},{" "}
            {selectedPoint.longitude.toFixed(5)}
          </Text>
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
  input: {
    minHeight: 46,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    color: "#111827",
  },
  mapSection: {
    overflow: "hidden",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  map: {
    height: 320,
    width: "100%",
  },
  locationButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 16,
    backgroundColor: "#2563EB",
  },
  locationButtonDisabled: {
    opacity: 0.7,
  },
  locationButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  errorText: {
    color: "#B91C1C",
    fontSize: 14,
    lineHeight: 20,
  },
  coordinates: {
    color: "#374151",
    fontSize: 14,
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
