import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity } from 'react-native';
import React, { useContext, useState } from 'react';
import CompB from './CompB';
import { UserContext } from './UserProvider';

const CompA = () => {
  const user = useContext(UserContext);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
    const [phone, setPhone] = useState(user.phone);
      const [place, setPlace] = useState(user.place);

  const updateUser = () => {
    user.setName(name);
    user.setEmail(email);
    user.setPhone(phone);
    user.setPlace(place);
  };

  return (
    <View>
      <Text style={styles.center}>CompA</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Phone"
        value={phone}
        onChangeText={setPhone}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Place"
        value={place}
        onChangeText={setPlace}
      />

      <TouchableOpacity style={styles.button} onPress={updateUser}>
        <Text style={styles.buttonText}>Update</Text>
      </TouchableOpacity>

      <CompB />
    </View>
  );
};

export default CompA;

const styles = StyleSheet.create({
  center: {
    alignSelf: 'center',
    fontSize: 16,
    marginVertical: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 8,
    margin: 10,
    borderRadius: 6,
    width:300
  },
  button: {
    backgroundColor: '#007bff',
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
