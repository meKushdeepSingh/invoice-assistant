import * as SecureStore from "expo-secure-store";
import { User, AuthResponse, AuthError } from "../types/auth";

// Secure storage keys
const TOKEN_KEY = "userToken";
const REFRESH_TOKEN_KEY = "refreshToken";
const USER_KEY = "userData";

class GoogleAuthService {
  private baseURL = "https://your-api-endpoint.com/api"; // Replace with your API endpoint

  // Authenticate using an ID token obtained via Expo Auth Session
  async authenticateWithIdToken(
    idToken: string,
    profile: { id: string; email: string; name?: string; photo?: string }
  ): Promise<AuthResponse> {
    if (!idToken) {
      throw new AuthError({
        code: "GOOGLE_TOKEN_ERROR",
        message: "Failed to get Google ID token",
      });
    }

    const user: User = {
      id: profile.id,
      email: profile.email,
      name: profile.name || profile.email,
      phone: "",
      avatar: profile.photo,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      provider: "google",
      googleId: profile.id,
    };

    const authResponse = await this.verifyGoogleTokenWithBackend(idToken, user);

    await this.storeTokens(authResponse.token, authResponse.refreshToken);
    await this.storeUser(authResponse.user);

    return authResponse;
  }

  // Sign out (clear local session)
  async signOut(): Promise<void> {
    try {
      await this.clearTokens();
    } catch (error) {
      console.error("Google Sign-Out error:", error);
      // Even if Google sign-out fails, clear local storage
      await this.clearTokens();
    }
  }

  // Token management methods
  private async storeTokens(
    token: string,
    refreshToken?: string
  ): Promise<void> {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    if (refreshToken) {
      await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
    }
  }

  async getToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(TOKEN_KEY);
  }

  async getRefreshToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  }

  private async clearTokens(): Promise<void> {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
    await SecureStore.deleteItemAsync(USER_KEY);
  }

  // User data management
  private async storeUser(user: User): Promise<void> {
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
  }

  async getStoredUser(): Promise<User | null> {
    const userData = await SecureStore.getItemAsync(USER_KEY);
    return userData ? JSON.parse(userData) : null;
  }

  // Verify Google token with your backend
  private async verifyGoogleTokenWithBackend(
    idToken: string,
    user: User
  ): Promise<AuthResponse> {
    try {
      // This is where you'd send the Google ID token to your backend
      // Your backend should verify the token with Google and return a JWT
      const response = await this.mockBackendVerification(idToken, user);
      return response;
    } catch (error) {
      console.error("Backend verification error:", error);
      throw new AuthError({
        code: "BACKEND_VERIFICATION_ERROR",
        message: "Failed to verify Google token with backend",
      });
    }
  }

  // Mock backend verification (replace with actual API call)
  private async mockBackendVerification(
    idToken: string,
    user: User
  ): Promise<AuthResponse> {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock successful response
    return {
      user,
      token: "mock_jwt_token_" + Date.now(),
      refreshToken: "mock_refresh_token_" + Date.now(),
    };
  }

  // Refresh JWT token
  async refreshToken(): Promise<string | null> {
    try {
      const refreshToken = await this.getRefreshToken();
      if (!refreshToken) return null;

      // Call your backend to refresh the token
      const response = await this.mockTokenRefresh(refreshToken);

      if (response.token) {
        await this.storeTokens(response.token, response.refreshToken);
        return response.token;
      }

      return null;
    } catch (error) {
      console.error("Token refresh failed:", error);
      await this.clearTokens();
      return null;
    }
  }

  // Mock token refresh (replace with actual API call)
  private async mockTokenRefresh(refreshToken: string): Promise<any> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      token: "refreshed_jwt_token_" + Date.now(),
      refreshToken: "refreshed_refresh_token_" + Date.now(),
    };
  }

  // Error handling
  private handleAuthError(error: any): AuthError {
    if (error instanceof AuthError) {
      return error;
    }

    if (error?.response?.data) {
      return new AuthError({
        code: error.response.data.code || "UNKNOWN_ERROR",
        message: error.response.data.message || "An error occurred",
        field: error.response.data.field,
      });
    }

    return new AuthError({
      code: "NETWORK_ERROR",
      message: "Network error. Please check your connection and try again.",
    });
  }
}

export const googleAuthService = new GoogleAuthService();
