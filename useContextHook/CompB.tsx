import { StyleSheet, Text, View } from 'react-native';
import React, { useContext } from 'react';
import CompC from './CompC';
import { UserContext } from './UserProvider';

const CompB = () => {
    const user = useContext(UserContext)
  return (
    <View>
      {/* <Text style={{alignSelf:'center'}}>CompB</Text>
      <Text style={{alignSelf:'center'}}>{user.email}</Text>
      <Text style={{alignSelf:'center'}}>{user.place}</Text> */}
      <Text></Text>
      <CompC />
    </View>
  );
};

export default CompB;

const styles = StyleSheet.create({});
