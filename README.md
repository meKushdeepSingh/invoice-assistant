# Invoice Assistant - Expo Router Refactor

A secure, fintech-grade React Native app built with Expo Router for navigation and authentication.

## 🏗 Architecture Overview

This app has been completely refactored to use **Expo Router** for navigation with secure authentication flows, removing all React Navigation dependencies.

### Key Features

- ✅ **Expo Router Navigation**: File-based routing with grouped layouts
- ✅ **Secure Authentication**: Token-based auth with `expo-secure-store`
- ✅ **Biometric Authentication**: Fingerprint/Face ID support via `expo-local-authentication`
- ✅ **Context-Driven State Management**: Global auth state with React Context
- ✅ **Fintech-Grade Security**: Encrypted token storage and secure practices
- ✅ **Modular Architecture**: Clean folder structure with separation of concerns
- ✅ **TypeScript Support**: Full type safety throughout the application

## 📁 Project Structure

```
InvoiceAssistant/
├── app/                          # Expo Router screens
│   ├── (auth)/                   # Authentication group
│   │   ├── _layout.tsx           # Auth layout with redirect logic
│   │   ├── login.tsx             # Login screen
│   │   ├── signup.tsx            # Signup screen
│   │   └── forgot-password.tsx   # Password reset screen
│   ├── (dashboard)/              # Protected dashboard group
│   │   ├── _layout.tsx           # Dashboard layout with auth guard
│   │   ├── index.tsx             # Dashboard home screen
│   │   ├── invoices.tsx          # Invoices management
│   │   └── profile.tsx           # User profile & settings
│   ├── _layout.tsx               # Root layout with AuthProvider
│   └── index.tsx                 # App entry point with auth redirect
├── components/                   # Reusable UI components
│   ├── AuthForm.tsx              # Authentication form component
│   ├── Logo.tsx                  # App logo component
│   └── index.ts                  # Component exports
├── context/                      # React Context providers
│   ├── AuthContext.tsx           # Authentication context & provider
│   └── index.ts                  # Context exports
├── services/                     # API and business logic
│   ├── authService.ts            # Authentication service
│   └── index.ts                  # Service exports
├── utils/                        # Utility functions
│   ├── validators.ts             # Input validation utilities
│   └── index.ts                  # Utility exports
├── constants/                    # App constants and theme
│   ├── colors.ts                 # Color palette and design tokens
│   └── index.ts                  # Constants exports
├── types/                        # TypeScript type definitions
│   ├── auth.ts                   # Authentication types
│   └── index.ts                  # Type exports
├── assets/                       # Static assets
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
└── index.ts                      # Expo Router entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Expo CLI
- iOS Simulator or Android Emulator (or physical device)

### Installation

1. **Install dependencies:**

   ```bash
   yarn install
   ```

2. **Start the development server:**

   ```bash
   yarn start
   ```

3. **Run on your preferred platform:**
   ```bash
   yarn ios     # iOS Simulator
   yarn android # Android Emulator
   yarn web     # Web browser
   ```

## 🔐 Authentication Flow

### Authentication States

The app handles three main authentication states:

1. **Loading**: Checking stored authentication tokens
2. **Authenticated**: User is signed in and can access dashboard
3. **Unauthenticated**: User needs to sign in

### Authentication Methods

- **Email/Password**: Traditional login with validation
- **Biometric**: Fingerprint/Face ID authentication
- **OTP/Magic Links**: Passwordless authentication (ready for implementation)
- **Password Reset**: Secure password recovery flow

### Security Features

- **Encrypted Storage**: All tokens stored using `expo-secure-store`
- **Token Refresh**: Automatic token refresh with fallback
- **Biometric Protection**: Optional biometric unlock
- **Input Validation**: Comprehensive form validation
- **Error Handling**: User-friendly error messages

## 🎨 UI/UX Design

### Design Principles

- **Fintech-Grade**: Professional, trustworthy design
- **Accessibility**: WCAG compliant components
- **Responsive**: Works on all screen sizes
- **Consistent**: Design system with reusable components

### Color Palette

The app uses a professional blue theme suitable for financial applications:

- **Primary**: Deep Blue (#1E40AF)
- **Secondary**: Emerald Green (#10B981)
- **Success**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Error**: Red (#EF4444)

## 🛡 Security Implementation

### Token Management

```typescript
// Secure token storage
await SecureStore.setItemAsync("userToken", token);
const token = await SecureStore.getItemAsync("userToken");
```

### Biometric Authentication

```typescript
// Enable biometric authentication
const result = await LocalAuthentication.authenticateAsync({
  promptMessage: "Authenticate to access your account",
  fallbackLabel: "Use passcode",
});
```

### Input Validation

All user inputs are validated using utility functions:

- Email format validation
- Password strength requirements
- Phone number formatting
- OTP code validation

## 📱 Screen Navigation

### Route Groups

- **(auth)**: Authentication screens (login, signup, forgot-password)
- **(dashboard)**: Protected screens (dashboard, invoices, profile)

### Navigation Guards

Each group has layout files that handle authentication:

- **Auth Layout**: Redirects to dashboard if already authenticated
- **Dashboard Layout**: Redirects to login if not authenticated

### Deep Linking

The app supports deep linking with the scheme `invoiceassistant://`:

```
invoiceassistant://auth/login
invoiceassistant://dashboard/invoices
invoiceassistant://dashboard/profile
```

## 🔧 Development

### Adding New Screens

1. Create a new file in the appropriate group folder
2. Export a default React component
3. The route will be automatically available

### Adding New Components

1. Create component in `/components` folder
2. Export from `/components/index.ts`
3. Import using `import { ComponentName } from '../components'`

### Extending Authentication

To add new authentication methods:

1. Update types in `/types/auth.ts`
2. Extend `AuthService` in `/services/authService.ts`
3. Add methods to `AuthContext` in `/context/AuthContext.tsx`

## 📦 Dependencies

### Core Dependencies

- **expo**: ~54.0.9
- **expo-router**: ~6.0.7
- **expo-secure-store**: ~15.0.7
- **expo-local-authentication**: ~17.0.4
- **react**: 19.1.0
- **react-native**: 0.81.4

### Removed Dependencies

- ❌ @react-navigation/native
- ❌ @react-navigation/stack
- ❌ react-native-keychain (replaced with expo-secure-store)

## 🚦 Environment Setup

### Configuration

The app is configured for:

- **Deep Linking**: Custom URL scheme
- **Biometric Auth**: iOS and Android support
- **Secure Storage**: Encrypted token storage
- **TypeScript**: Full type checking

### Build Configuration

Update `app.json` for production builds:

```json
{
  "expo": {
    "scheme": "invoiceassistant",
    "plugins": ["expo-router", "expo-secure-store", "expo-local-authentication"]
  }
}
```

## 🧪 Testing

### Authentication Testing

The app includes mock authentication for development:

- **Mock Users**: Predefined test accounts
- **Network Simulation**: Simulated API delays
- **Error Testing**: Various error scenarios

### Production Integration

Replace mock implementations in `authService.ts` with your actual API endpoints:

```typescript
private baseURL = 'https://your-api-endpoint.com/api';
```

## 🚀 Deployment

### Building for Production

1. **Configure app.json** with your app details
2. **Update API endpoints** in services
3. **Build the app**:
   ```bash
   expo build:ios
   expo build:android
   ```

### Environment Variables

For production, configure:

- API base URLs
- Authentication endpoints
- Biometric settings
- Deep linking schemes

## 📝 License

This project is private and proprietary.

---

**Built with ❤️ using Expo Router and React Native**

