import { Redirect } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function IndexScreen() {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading state while checking authentication
  if (isLoading) {
    return null; // You could show a loading screen here
  }

  // Redirect based on authentication status
  if (isAuthenticated) {
    return <Redirect href="/(dashboard)" />;
  } else {
    return <Redirect href="/(auth)/google-signin" />;
  }
}
