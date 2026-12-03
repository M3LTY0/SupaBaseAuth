import { Tabs } from "expo-router";
<<<<<<< HEAD
import { useAuth } from "../../../lib/auth";
=======
import { useContext, useState } from "react";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { AuthContext } from "../../../lib/AuthProvider";
import { supabase } from "../../../lib/supabase";
import { getAuthErrorMessage } from "../../../lib/authErrors";

// Shows the signed-in user's email and a Log Out button on the right of the header.
// Signing out clears the session, and the root layout switches back to the sign-in screen.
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

  return (
    <View style={styles.account}>
      <Text style={styles.email} numberOfLines={1}>
        {session?.user.email}
      </Text>
      <Pressable
        style={[styles.logOut, signingOut && styles.logOutDisabled]}
        onPress={onSignOut}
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
>>>>>>> 1674fa3ae51ddb3f8dc81162a4f200dc2b4541b1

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
      {/* Only admins get this tab; everyone else is redirected if they open /admin. */}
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
