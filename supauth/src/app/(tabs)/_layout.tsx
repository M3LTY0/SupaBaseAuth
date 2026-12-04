import { Tabs } from "expo-router";
import { useContext, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useAuth } from "../../../lib/auth";
import { AuthContext } from "../../../lib/AuthProvider";
import { supabase } from "../../../lib/supabase";
import { getAuthErrorMessage } from "../../../lib/authErrors";

// Displays the signed-in user's email and logout button.
function HeaderAccount() {
  const { session } = useContext(AuthContext);
  const [signingOut, setSigningOut] = useState(false);

  const onSignOut = async () => {
    setSigningOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        Alert.alert("Couldn't log out", getAuthErrorMessage(error));
      }
    } catch (error) {
      Alert.alert("Couldn't log out", getAuthErrorMessage(error));
    } finally {
      setSigningOut(false);
    }
  };

  // Ask for confirmation before signing the user out.
  const confirmSignOut = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out of Employ Portal?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Log Out",
          style: "destructive",
          onPress: onSignOut,
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.account}>
      <Text style={styles.email} numberOfLines={1}>
        {session?.user.email}
      </Text>

      <Pressable
        style={[styles.logOut, signingOut && styles.logOutDisabled]}
        onPress={confirmSignOut}
        disabled={signingOut}
      >
        {signingOut ? (
          <ActivityIndicator size="small" color="#334155" />
        ) : (
          <Text style={styles.logOutText}>Log Out</Text>
        )}
      </Pressable>
    </View>
  );
}

export default function TabLayout() {
  const { isAdmin } = useAuth();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#4f46e5",
        headerRight: () => <HeaderAccount />,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="shifts" options={{ title: "My Shifts" }} />
      <Tabs.Screen name="payroll" options={{ title: "Payroll" }} />

      {/* Restrict the admin tab to admin users. */}
      <Tabs.Protected guard={isAdmin}>
        <Tabs.Screen name="admin" options={{ title: "Admin" }} />
      </Tabs.Protected>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  account: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginRight: 16,
  },
  email: {
    fontSize: 14,
    color: "#475569",
    maxWidth: 180,
  },
  logOut: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  logOutDisabled: {
    opacity: 0.6,
  },
  logOutText: {
    fontSize: 14,
    color: "#334155",
  },
});

