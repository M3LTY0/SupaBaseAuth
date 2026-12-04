
import { Stack } from "expo-router";
import { useContext } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { AuthContext, AuthProvider } from "../../lib/AuthProvider";
import { ShiftsProvider } from "../../lib/shifts";
import { styles } from "../../styles/formStyles";

// Display a loading screen while restoring the session.
function LoadingScreen() {
  return (
    <View style={styles.centeredContainer}>
      <ActivityIndicator size="large" color="#4f46e5" />
      <Text style={styles.loadingText}>Loading...</Text>
    </View>
  );
}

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

