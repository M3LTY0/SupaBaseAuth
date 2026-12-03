import { Stack } from "expo-router";
import { AuthProvider} from "../../lib/AuthProvider";
import {useContext} from "react"
import {AuthContext} from '../../lib/AuthProvider'

// Signed out: only the (auth) screens exist. Signed in: only the (tabs) screens.
// Expo Router redirects automatically when the sign-in state changes.
function RootNavigator() {
  const { session } = useContext(AuthContext)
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
      <RootNavigator />
    </AuthProvider>
  );
}
