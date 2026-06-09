import React, { useState } from 'react';
import { router } from 'expo-router';
import api from '../src/services/api';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function RegisterScreen() {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {

    try {

      await api.post('/auth/signup', {
        firstName,
        lastName,
        username,
        email,
        password,
        role: ['homeowner']
      });

      Alert.alert(
        'Success',
        'OTP sent to your email'
      );

      router.push({
  pathname: '/verify-otp',
  params: {
    email: email.toString()
  }
} as any);

    } catch(error) {

      console.log(error);

      Alert.alert(
        'Error',
        'Registration Failed'
      );
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Create Account
      </Text>

      <TextInput
        placeholder="First Name"
        value={firstName}
        onChangeText={setFirstName}
        style={styles.input}
      />

      <TextInput
        placeholder="Last Name"
        value={lastName}
        onChangeText={setLastName}
        style={styles.input}
      />

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
      >
        <Text style={styles.buttonText}>
          Create Account
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:20,
    backgroundColor:'#fff'
  },

  heading:{
    fontSize:28,
    fontWeight:'bold',
    marginBottom:20
  },

  input:{
    borderWidth:1,
    borderColor:'#ddd',
    borderRadius:10,
    padding:15,
    marginBottom:15
  },

  button:{
    backgroundColor:'#10B981',
    padding:15,
    borderRadius:10
  },

  buttonText:{
    color:'#fff',
    textAlign:'center',
    fontWeight:'bold'
  }
});