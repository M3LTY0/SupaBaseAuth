import { Tabs } from "expo-router";
import { useAuth } from "../../../lib/auth";

export default function TabLayout() {
  const { isAdmin } = useAuth();

  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#4f46e5" }}>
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
