import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#4f46e5" }}>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="shifts" options={{ title: "My Shifts" }} />
      <Tabs.Screen name="payroll" options={{ title: "Payroll" }} />
      <Tabs.Screen name="signIn" options={{ title: "Sign In" }} />
      <Tabs.Screen name="signUp" options={{ title: "Sign Up" }} />
    </Tabs>
  );
}
