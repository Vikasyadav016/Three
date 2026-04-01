import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{
        tabBarIcon: ({ color }) => <Ionicons name="home" color={color} size={22} />
      }} />
      <Tabs.Screen name="scan" options={{
        tabBarIcon: ({ color }) => <Ionicons name="camera" color={color} size={22} />
      }} />
      <Tabs.Screen name="market" options={{
        tabBarIcon: ({ color }) => <Ionicons name="cash" color={color} size={22} />
      }} />
      <Tabs.Screen name="profile" options={{
        tabBarIcon: ({ color }) => <Ionicons name="person" color={color} size={22} />
      }} />
    </Tabs>
  );
}