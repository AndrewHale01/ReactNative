import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="screens/form/step1" options={{ title: "Крок 1" }} />
      <Stack.Screen name="screens/form/step2" options={{ title: "Крок 2" }} />
      <Stack.Screen name="screens/form/step3" options={{ title: "Крок 3" }} />
      <Stack.Screen name="screens/form/step4" options={{ title: "Крок 4" }} />
      <Stack.Screen name="screens/form/step5" options={{ title: "Крок 5" }} />
      <Stack.Screen name="screens/form/success" options={{ title: "Успіх" }} />
    </Stack>
  );
}
