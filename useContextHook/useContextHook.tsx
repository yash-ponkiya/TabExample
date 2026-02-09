import { StyleSheet, Text } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CompA from './CompA';
import UserProvider from './UserProvider';

const UseContextHook = () => {
  return (
    <UserProvider>
      <SafeAreaView style={{alignSelf:'center',flex:1,alignContent:'center'}}>
        <Text style={{alignSelf:'center'}}>Main</Text>
        <CompA />
      </SafeAreaView>
    </UserProvider>
  );
};

export default UseContextHook;

const styles = StyleSheet.create({});
