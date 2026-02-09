import { StyleSheet, Text, View } from 'react-native';
import React, { useContext } from 'react';
import { UserContext } from './UserProvider';

const CompC = () => {
    const user = useContext(UserContext);

    return (
        <View>
            <Text style={{ alignSelf: 'center' }}>CompC</Text>
            <Text style={{ alignSelf: 'center' }}>{user.name}</Text>
            <Text style={{ alignSelf: 'center' }}>{user.email}</Text>
            <Text style={{ alignSelf: 'center' }}>{user.phone}</Text>
            <Text style={{ alignSelf: 'center' }}>{user.place}</Text>
        </View>
    );
};

export default CompC;

const styles = StyleSheet.create({});
