import '~/global.css';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import { useEffect } from 'react';
import { AppState, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function TabLayout() {
  useEffect(() => {
    const setStatusBarDark = () => {
      RNStatusBar.setBarStyle('dark-content', true);
    };

    setStatusBarDark();

    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        setStatusBarDark();
      }
    });

    return () => sub.remove();
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#000',
          tabBarStyle: {
            backgroundColor: '#f1efee',
            borderTopColor: '#f1efee',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            headerShown: false,
            tabBarIcon: ({ color }) => <FontAwesome size={24} name="home" color={color} />,
          }}
        />
        <Tabs.Screen
          name="significant"
          options={{
            title: 'Significant',
            headerShown: false,
            tabBarIcon: ({ color }) => <MaterialIcons name="waves" size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="last30days"
          options={{
            title: 'Past 30 Days',
            headerShown: false,
            tabBarIcon: ({ color }) => <FontAwesome size={24} name="history" color={color} />,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'About',
            headerShown: false,
            tabBarIcon: ({ color }) => <FontAwesome6 size={24} name="circle-info" color={color} />,
          }}
        />
      </Tabs>
    </>
  );
}
