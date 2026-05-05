import "./global.css";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";

import DashboardScreen from "./src/screens/DashboardScreen";
import QuestsScreen from "./src/screens/QuestsScreen";
import CollectionScreen from "./src/screens/CollectionScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: "#0E1020",
              borderTopColor: "#1E2135",
              borderTopWidth: 1,
              paddingBottom: 10,
              paddingTop: 8,
              height: 68,
            },
            tabBarActiveTintColor: "#7C6FF7",
            tabBarInactiveTintColor: "#6E6B90",
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: "600",
              marginTop: 2,
            },
          }}
        >
          <Tab.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{
              tabBarLabel: "Home",
              tabBarIcon: ({ color }) => (
                <Text style={{ color, fontSize: 22 }}>⚡</Text>
              ),
            }}
          />
          <Tab.Screen
            name="Quests"
            component={QuestsScreen}
            options={{
              tabBarLabel: "Quests",
              tabBarIcon: ({ color }) => (
                <Text style={{ color, fontSize: 22 }}>🎯</Text>
              ),
            }}
          />
          <Tab.Screen
            name="Collection"
            component={CollectionScreen}
            options={{
              tabBarLabel: "Collection",
              tabBarIcon: ({ color }) => (
                <Text style={{ color, fontSize: 22 }}>🏆</Text>
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
