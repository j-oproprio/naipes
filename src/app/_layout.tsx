import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="home" color="blue" />,
        }}
      />
      <Tabs.Screen
        name="copas"
        options={{
          title: 'copas',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="heart" color="red" />,
        }}
      />
      <Tabs.Screen
        name="espadas"
        options={{
          title: 'espadas',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="rocket" color="black" />,
        }}
      />
      <Tabs.Screen
        name="ouros"
        options={{
          title: 'ouros',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="diamond" color="red" />,
        }}
      />
      <Tabs.Screen
        name="paus"
        options={{
          title: 'paus',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="star" color="black" />,
        }}
      />
    </Tabs>
  );
}
