export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
  lastLoginAt: string;
  provider?: "email" | "google" | "phone";
  googleId?: string;
}

export interface AuthCredentials {
  email: string;
  password?: string;
  phone?: string;
  otp?: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  token: string | null;
}

export interface AuthContextType extends AuthState {
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  enableBiometric: () => Promise<boolean>;
  authenticateWithBiometric: () => Promise<boolean>;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export class AuthError extends Error {
  public code: string;
  public field?: string;

  constructor(error: { code: string; message: string; field?: string }) {
    super(error.message);
    this.name = "AuthError";
    this.code = error.code;
    this.field = error.field;
  }
}

export interface BiometricAuthResult {
  success: boolean;
  error?: string;
  warning?: string;
}
