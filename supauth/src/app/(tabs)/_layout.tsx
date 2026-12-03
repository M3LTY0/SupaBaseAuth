import { Tabs } from "expo-router";
import { useContext } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { AuthContext } from "../../../lib/AuthProvider";
import { supabase } from "../../../lib/supabase";
import { friendlyAuthError } from "../../../lib/authErrors";

// Shows the signed-in user's email and a Log Out button on the right of the header.
// Signing out clears the session, and the root layout switches back to the sign-in screen.
function HeaderAccount() {
  const { session } = useContext(AuthContext);

  const onLogOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) Alert.alert("Couldn't log out", friendlyAuthError(error));
    } catch (error) {
      Alert.alert("Couldn't log out", friendlyAuthError(error));
    }
  };

  return (
    <View style={styles.account}>
      <Text style={styles.email} numberOfLines={1}>
        {session?.user.email}
      </Text>
      <Pressable style={styles.logOut} onPress={onLogOut}>
        <Text style={styles.logOutText}>Log Out</Text>
      </Pressable>
    </View>
  );
}

export default function TabLayout() {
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
  logOutText: {
    fontSize: 14,
    color: "#334155",
  },
});
