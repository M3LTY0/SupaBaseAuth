import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../../lib/auth";
import { ShiftsProvider } from "../../lib/shifts";

// Signed out: only the (auth) screens exist. Signed in: only the (tabs) screens.
// Expo Router redirects automatically when the sign-in state changes.
function RootNavigator() {
  const { userEmail } = useAuth();
  const signedIn = userEmail !== null;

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
