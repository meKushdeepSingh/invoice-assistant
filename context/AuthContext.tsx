import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Alert } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { googleAuthService } from "../services/googleAuthService";
import { AuthContextType, AuthState, User, AuthError } from "../types/auth";

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Google Web Client ID - Replace with your actual client ID
const GOOGLE_WEB_CLIENT_ID =
  "348277353819-cu455ichtjpvvvvke3ibe0f1rob5cc11.apps.googleusercontent.com";

// Ensure web browser auth session is completed (no-op on native)
WebBrowser.maybeCompleteAuthSession();

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    token: null,
  });

  // Initialize authentication state
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      // Check for stored user and token
      const [token, user] = await Promise.all([
        googleAuthService.getToken(),
        googleAuthService.getStoredUser(),
      ]);

      if (token && user) {
        // Verify token is still valid by attempting to refresh it
        const refreshedToken = await googleAuthService.refreshToken();
        if (refreshedToken) {
          setAuthState({
            user,
            isLoading: false,
            isAuthenticated: true,
            token: refreshedToken,
          });
          return;
        }
      }

      // Clear invalid session
      await googleAuthService.signOut();
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
        token: null,
      });
    } catch (error) {
      console.error("Auth initialization error:", error);
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
        token: null,
      });
    }
  };

  // Set up Google auth request for Expo Go
  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: GOOGLE_WEB_CLIENT_ID,
    responseType: "id_token",
    scopes: ["openid", "profile", "email"],
    selectAccount: true,
  });

  useEffect(() => {
    const completeSignIn = async () => {
      if (response?.type !== "success") return;

      try {
        setAuthState((prev) => ({ ...prev, isLoading: true }));

        const idToken =
          response.authentication?.idToken ||
          (response.params as any)?.id_token;
        const accessToken = response.authentication?.accessToken;

        // Fetch user profile using access token
        let profile: {
          id: string;
          email: string;
          name?: string;
          photo?: string;
        } = {
          id: "",
          email: "",
        };

        if (accessToken) {
          const res = await fetch(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            {
              headers: { Authorization: `Bearer ${accessToken}` },
            }
          );
          const json = await res.json();
          profile = {
            id: json.sub,
            email: json.email,
            name: json.name,
            photo: json.picture,
          };
        }

        const auth = await googleAuthService.authenticateWithIdToken(
          idToken as string,
          profile
        );

        setAuthState({
          user: auth.user,
          isLoading: false,
          isAuthenticated: true,
          token: auth.token,
        });

        Alert.alert(
          "Welcome!",
          `Hello ${auth.user.name}, you've successfully signed in with Google.`,
          [{ text: "OK" }]
        );
      } catch (error) {
        setAuthState((prev) => ({ ...prev, isLoading: false }));
        handleAuthError(error as AuthError);
      }
    };

    completeSignIn();
  }, [response]);

  const signInWithGoogle = async (): Promise<void> => {
    await promptAsync();
  };

  const signOut = async (): Promise<void> => {
    try {
      setAuthState((prev) => ({ ...prev, isLoading: true }));

      await googleAuthService.signOut();

      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
        token: null,
      });

      Alert.alert("Signed Out", "You have been successfully signed out.", [
        { text: "OK" },
      ]);
    } catch (error) {
      console.error("Sign out error:", error);
      // Even if server signout fails, clear local state
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
        token: null,
      });
    }
  };

  const enableBiometric = async (): Promise<boolean> => {
    try {
      // For now, we'll keep the biometric functionality from the old service
      // You can integrate this with your backend if needed
      Alert.alert(
        "Biometric Authentication",
        "Biometric authentication will be available in a future update.",
        [{ text: "OK" }]
      );
      return false;
    } catch (error) {
      console.error("Enable biometric error:", error);
      Alert.alert(
        "Error",
        "An error occurred while enabling biometric authentication.",
        [{ text: "OK" }]
      );
      return false;
    }
  };

  const authenticateWithBiometric = async (): Promise<boolean> => {
    try {
      // For now, we'll keep the biometric functionality from the old service
      // You can integrate this with your backend if needed
      Alert.alert(
        "Biometric Authentication",
        "Biometric authentication will be available in a future update.",
        [{ text: "OK" }]
      );
      return false;
    } catch (error) {
      console.error("Biometric authentication error:", error);
      return false;
    }
  };

  const handleAuthError = (error: AuthError) => {
    let title = "Authentication Error";
    let message =
      error.message || "An unexpected error occurred. Please try again.";

    switch (error.code) {
      case "GOOGLE_SIGNIN_CANCELLED":
        title = "Sign-In Cancelled";
        message = "Google Sign-In was cancelled.";
        break;
      case "GOOGLE_SIGNIN_IN_PROGRESS":
        title = "Sign-In In Progress";
        message = "Google Sign-In is already in progress. Please wait.";
        break;
      case "GOOGLE_PLAY_SERVICES_UNAVAILABLE":
        title = "Google Play Services Required";
        message = "Please install or update Google Play Services to continue.";
        break;
      case "GOOGLE_NOT_CONFIGURED":
        title = "Configuration Error";
        message = "Google Sign-In is not properly configured.";
        break;
      case "NETWORK_ERROR":
        title = "Connection Error";
        message = "Please check your internet connection and try again.";
        break;
      case "BACKEND_VERIFICATION_ERROR":
        title = "Verification Error";
        message = "Failed to verify your Google account. Please try again.";
        break;
      default:
        break;
    }

    Alert.alert(title, message, [{ text: "OK" }]);
  };

  const contextValue: AuthContextType = {
    ...authState,
    signInWithGoogle,
    signOut,
    enableBiometric,
    authenticateWithBiometric,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
