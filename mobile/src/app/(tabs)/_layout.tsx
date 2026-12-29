import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabLayout() {
  return (
  <Tabs screenOptions={{ tabBarActiveTintColor : "#2f3fd0" , headerShown : false }}>
    <Tabs.Screen name="index" options={{ title : "Accueil" , tabBarIcon : ({ color }) => <Text style={{ color : color , fontSize : 20 }}>🏠</Text> }} />
    <Tabs.Screen name="catalogue" options={{ title : "Catalogue" , tabBarIcon : ({ color }) => <Text style={{ color : color , fontSize : 20 }}>📚</Text> }} />
    <Tabs.Screen name="loans" options={{ title : "Mes loans" , tabBarIcon : ({ color }) => <Text style={{ color : color , fontSize : 20 }}>📋</Text> }} />
  </Tabs> ) }
