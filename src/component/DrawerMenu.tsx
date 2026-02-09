import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  activeItem: string;
  onItemPress: (screen: string) => void;
};

const MENU_ITEMS = ['Home', 'Profile', 'Setting', 'Notification'];

const DrawerMenu = ({ activeItem, onItemPress }: Props) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Menu</Text>

      {MENU_ITEMS.map(item => (
        <TouchableOpacity
          key={item}
          style={[
            styles.item,
            activeItem === item && styles.activeItem,
          ]}
          onPress={() => onItemPress(item)}
        >
          <Text
            style={[
              styles.text,
              activeItem === item && styles.activeText,
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </SafeAreaView>
  );
};

export default DrawerMenu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 15,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  text: {
    fontSize: 18,
    color: '#999',
  },
  activeItem: {
    backgroundColor: '#dbe8f7',
  },
  activeText: {
    color: '#2a4bd7',
    fontWeight: '600',
  },
});
