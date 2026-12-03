import { Stack } from "expo-router";
<<<<<<< HEAD
import { AuthProvider, useAuth } from "../../lib/auth";
import { ShiftsProvider } from "../../lib/shifts";
=======
import { useContext } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { AuthContext, AuthProvider } from "../../lib/AuthProvider";
import { styles } from "../../styles/formStyles";

function LoadingScreen() {
  return (
    <View style={styles.centeredContainer}>
      <ActivityIndicator size="large" color="#4f46e5" />
      <Text style={styles.loadingText}>Loading…</Text>
    </View>
  );
}
>>>>>>> 1674fa3ae51ddb3f8dc81162a4f200dc2b4541b1

// Signed out: only the (auth) screens exist. Signed in: only the (tabs) screens.
// Expo Router redirects automatically when the sign-in state changes.
function RootNavigator() {
  const { session, loading } = useContext(AuthContext);

  if (loading) {
    return <LoadingScreen />;
  }

  const signedIn = session !== null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ShiftsProvider>
        <RootNavigator />
      </ShiftsProvider>
    </AuthProvider>
  );
}
