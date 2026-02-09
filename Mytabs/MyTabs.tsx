import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  DrawerLayoutAndroid,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingScreen from '../screens/SettingScreen';
import NotificationScreen from '../screens/NotificationsScreen';
import TabItem from '../src/component/TabItem';
import DrawerMenu from '../src/component/DrawerMenu';

const Tab = createBottomTabNavigator();

export default function MyTabs() {
  const drawer = useRef<DrawerLayoutAndroid>(null);
  const navigation = useNavigation<any>();
  const [activeItem, setActiveItem] = useState('Home');

  const navigateAndClose = (screen: string) => {
    setActiveItem(screen);
    navigation.navigate(screen);
    drawer.current?.closeDrawer();
  };

  return (
    <DrawerLayoutAndroid
      ref={drawer}
      drawerWidth={260}
      drawerPosition="left"
      renderNavigationView={() => (
        <DrawerMenu
          activeItem={activeItem}
          onItemPress={navigateAndClose}
        />
      )}
    >
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => drawer.current?.openDrawer()}
      >
        <Ionicons name="menu" size={30} color="#000" />
      </TouchableOpacity>

      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: 'white',
          tabBarInactiveTintColor: 'black',
          tabBarStyle: { height: 80 },
          tabBarItemStyle: {
            marginTop: 15,
            justifyContent: 'center',
            alignItems: 'center',
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabItem
                icon="home-outline"
                label="Home"
                focused={focused}
                color={color}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabItem
                icon="person-outline"
                label="Profile"
                focused={focused}
                color={color}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Setting"
          component={SettingScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabItem
                icon="settings-outline"
                label="Setting"
                focused={focused}
                color={color}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Notification"
          component={NotificationScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabItem
                icon="notifications-outline"
                label="Notification"
                focused={focused}
                color={color}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </DrawerLayoutAndroid>
  );
}

const styles = StyleSheet.create({
  menuButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
});
