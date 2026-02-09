import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  icon: any;
  label: string;
  focused: boolean;
  color: string;
};

const TabItem = ({ icon, label, focused, color }: Props) => {
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: focused ? 'red' : 'yellow' },
      ]}
    >
      <Ionicons name={icon} size={22} color={color} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
};

export default TabItem;

const styles = StyleSheet.create({
  container: {
    height: 55,
    width: 100,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
});
