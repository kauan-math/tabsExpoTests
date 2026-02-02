import { Tabs } from "expo-router";
import React from "react";
import { Image, StyleSheet } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "#f4f4f4f4",
          borderTopWidth: 8,
          borderTopColor: "#0a3b60",
          height: 70,
          paddingTop: 5,
          shadowColor: "#2065db85",
          shadowOffset: {
            width: 0,
            height: -4,
          },
          shadowOpacity: 1,
          shadowRadius: 30,
          elevation: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: () => <Image source={require("@/assets/casa.gif")} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: () => (
            <Image style={s.iconTab} source={require("@/assets/search.png")} />
          ),
        }}
      />
    </Tabs>
  );
}

const s = StyleSheet.create({
  iconTab: {
    width: 24,
    height: 24,
  },
});
