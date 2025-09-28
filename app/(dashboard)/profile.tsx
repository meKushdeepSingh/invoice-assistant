import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Switch,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import {
  Colors,
  Spacing,
  FontSizes,
  FontWeights,
  BorderRadius,
} from "../../constants/colors";

export default function ProfileScreen() {
  const { user, signOut, enableBiometric } = useAuth();
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  React.useEffect(() => {
    checkBiometricStatus();
  }, []);

  const checkBiometricStatus = async () => {
    // Biometric status check not implemented in current auth flow
    setBiometricEnabled(false);
  };

  const handleBiometricToggle = async (value: boolean) => {
    if (value) {
      const success = await enableBiometric();
      setBiometricEnabled(success);
    } else {
      setBiometricEnabled(false);
      Alert.alert(
        "Biometric Disabled",
        "Biometric authentication has been disabled.",
        [{ text: "OK" }]
      );
    }
  };

  const handleSignOut = async () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await signOut();
        },
      },
    ]);
  };

  const profileSections = [
    {
      title: "Account Information",
      items: [
        {
          label: "Full Name",
          value: user?.name || "Not set",
          onPress: () =>
            Alert.alert(
              "Coming Soon",
              "Profile editing will be available soon."
            ),
        },
        {
          label: "Email",
          value: user?.email || "Not set",
          onPress: () =>
            Alert.alert("Coming Soon", "Email change will be available soon."),
        },
        {
          label: "Phone",
          value: user?.phone || "Not set",
          onPress: () =>
            Alert.alert(
              "Coming Soon",
              "Phone number change will be available soon."
            ),
        },
      ],
    },
    {
      title: "Security",
      items: [
        {
          label: "Change Password",
          value: "",
          onPress: () =>
            Alert.alert(
              "Coming Soon",
              "Password change will be available soon."
            ),
        },
        {
          label: "Two-Factor Authentication",
          value: "Disabled",
          onPress: () =>
            Alert.alert("Coming Soon", "2FA setup will be available soon."),
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          label: "Language",
          value: "English",
          onPress: () =>
            Alert.alert(
              "Coming Soon",
              "Language settings will be available soon."
            ),
        },
        {
          label: "Currency",
          value: "USD",
          onPress: () =>
            Alert.alert(
              "Coming Soon",
              "Currency settings will be available soon."
            ),
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name || "User"}</Text>
          <Text style={styles.userEmail}>
            {user?.email || "user@example.com"}
          </Text>
          <Text style={styles.memberSince}>
            Member since{" "}
            {user?.createdAt ? new Date(user.createdAt).getFullYear() : "2024"}
          </Text>
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Quick Settings</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Biometric Authentication</Text>
              <Text style={styles.settingDescription}>
                Use fingerprint or face ID to sign in
              </Text>
            </View>
            <Switch
              value={biometricEnabled}
              onValueChange={handleBiometricToggle}
              trackColor={{ false: Colors.gray300, true: Colors.primaryLight }}
              thumbColor={biometricEnabled ? Colors.primary : Colors.gray400}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Push Notifications</Text>
              <Text style={styles.settingDescription}>
                Receive notifications about invoices
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: Colors.gray300, true: Colors.primaryLight }}
              thumbColor={
                notificationsEnabled ? Colors.primary : Colors.gray400
              }
            />
          </View>
        </View>

        {profileSections.map((section, sectionIndex) => (
          <View
            key={sectionIndex}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={itemIndex}
                style={styles.sectionItem}
                onPress={item.onPress}
              >
                <View style={styles.sectionItemContent}>
                  <Text style={styles.sectionItemLabel}>{item.label}</Text>
                  <Text style={styles.sectionItemValue}>{item.value}</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <View style={styles.dangerSection}>
          <TouchableOpacity
            style={styles.dangerButton}
            onPress={handleSignOut}
          >
            <Text style={styles.dangerButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  backButtonText: {
    color: Colors.primary,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
  },
  placeholder: {
    width: 60, // Same width as back button for centering
  },
  scrollContent: {
    flexGrow: 1,
    padding: Spacing.lg,
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    color: Colors.textOnPrimary,
  },
  userName: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  userEmail: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  memberSince: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
  },
  settingsSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  settingInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  settingLabel: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  settingDescription: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionItemContent: {
    flex: 1,
  },
  sectionItemLabel: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  sectionItemValue: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  chevron: {
    fontSize: FontSizes.lg,
    color: Colors.textTertiary,
    marginLeft: Spacing.sm,
  },
  dangerSection: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xxl,
  },
  dangerButton: {
    backgroundColor: Colors.error,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    alignItems: "center",
  },
  dangerButtonText: {
    color: Colors.white,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
  },
});
