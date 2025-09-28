import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuthProvider } from "../context/AuthContext";
import { Colors } from "../constants/colors";

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar
        style="dark"
        backgroundColor={Colors.background}
      />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen
          name="(auth)"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="(dashboard)"
          options={{ headerShown: false }}
        />
      </Stack>
    </AuthProvider>
  );
}

