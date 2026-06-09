import React, { useState } from 'react';
import api from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
        const response = await api.post('/auth/signin', {
        username: email,
        password: password,
        });

        console.log(response.data);

        await AsyncStorage.setItem(
            'token',
            response.data.accessToken
        );

        await AsyncStorage.setItem(
            'role',
            response.data.roles[0]
        );

        alert('Login Successful');

        const role = response.data.roles[0];

        if (role === 'ROLE_ADMIN') {
            router.push('/admin');
        }
        else if (role === 'ROLE_HOMEOWNER') {
            router.push('/homeowner');
        }
        else if (role === 'ROLE_TECHNICIAN') {
            router.push('/technician');
        }

    } catch (error: any) {
        console.log(error);

        alert('Login Failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>⚡</Text>

      <Text style={styles.title}>
        Smart Home Energy Management
      </Text>

      <Text style={styles.subtitle}>
        Welcome Back
      </Text>

      <TextInput
        placeholder="Email or Username"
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
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>
          Sign In
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
  onPress={() => router.push('/register' as any) }
>
  <Text
    style={{
      textAlign: 'center',
      marginTop: 20,
      color: '#10B981',
      fontWeight: 'bold',
    }}
  >
    Create Account
  </Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    fontSize: 60,
    textAlign: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },

  subtitle: {
    textAlign: 'center',
    marginBottom: 30,
    color: 'gray',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
});