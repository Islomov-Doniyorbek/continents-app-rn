import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "lime",
        tabBarInactiveTintColor: "#518751ff",
        headerShown: false
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Bosh sahifa",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          )
        }}
      />
      <Tabs.Screen
        name="continentList"
        options={{
          title: "Qit'alar",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="globe" color={color} size={size} />
          )
        }}
      />
      <Tabs.Screen
      name="tests"
      options={{
        title: "Testlar",
        tabBarIcon: ({ color, size }) => (
            <Ionicons name="school" color={color} size={size} />
          )
      }}
      />
      <Tabs.Screen
      name="about"
      options={{
        title: "Haqida",
        tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid" color={color} size={size} />
          )
      }}
      />
      
    </Tabs>
  );
}
