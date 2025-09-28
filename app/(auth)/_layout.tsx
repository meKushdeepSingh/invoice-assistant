import { Stack, Redirect } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { Colors } from "../../constants/colors";

export default function AuthLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading state while checking authentication
  if (isLoading) {
    return null; // You could show a loading screen here
  }

  // Redirect to dashboard if already authenticated
  if (isAuthenticated) {
    return <Redirect href="/(dashboard)" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="google-signin" />
    </Stack>
  );
}
