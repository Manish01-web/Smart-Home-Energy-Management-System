import React, { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../src/services/api';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

export default function VerifyOtpScreen() {

  const { email } = useLocalSearchParams();

  const [otp, setOtp] = useState('');

  const handleVerifyOtp = async () => {

    try {

      const response = await api.post(
        '/auth/verify-otp',
        {
          email,
          otp
        }
      );

      console.log(response.data);

      await AsyncStorage.setItem(
        'token',
        response.data.accessToken
      );

      await AsyncStorage.setItem(
        'role',
        response.data.roles[0]
      );

      Alert.alert(
        'Success',
        'Email Verified Successfully'
      );

      const role = response.data.roles[0];

      if(role === 'ROLE_ADMIN'){
        router.replace('/admin');
      }
      else if(role === 'ROLE_HOMEOWNER'){
        router.replace('/homeowner');
      }
      else if(role === 'ROLE_TECHNICIAN'){
        router.replace('/technician');
      }

    } catch(error) {

      console.log(error);

      Alert.alert(
        'Error',
        'Invalid OTP'
      );
    }
  };

  const handleResendOtp = async () => {

    try {

      await api.post(
        '/auth/resend-otp',
        {
          email
        }
      );

      Alert.alert(
        'Success',
        'OTP Sent Again'
      );

    } catch(error) {

      console.log(error);

      Alert.alert(
        'Error',
        'Failed To Resend OTP'
      );
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Verify Email
      </Text>

      <Text style={styles.subheading}>
        OTP sent to:
      </Text>

      <Text style={styles.email}>
        {email}
      </Text>

      <TextInput
        placeholder="Enter 6 Digit OTP"
        keyboardType="number-pad"
        value={otp}
        onChangeText={setOtp}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleVerifyOtp}
      >
        <Text style={styles.buttonText}>
          Verify Email
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleResendOtp}
      >
        <Text style={styles.resend}>
          Resend OTP
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:'#fff',
    justifyContent:'center',
  },

  heading:{
    fontSize:30,
    fontWeight:'bold',
    textAlign:'center',
  },

  subheading:{
    textAlign:'center',
    marginTop:20,
  },

  email:{
    textAlign:'center',
    marginBottom:30,
    fontWeight:'bold',
  },

  input:{
    borderWidth:1,
    borderColor:'#ddd',
    borderRadius:10,
    padding:15,
    marginBottom:20,
  },

  button:{
    backgroundColor:'#10B981',
    padding:15,
    borderRadius:10,
  },

  buttonText:{
    color:'#fff',
    textAlign:'center',
    fontWeight:'bold',
  },

  resend:{
    textAlign:'center',
    marginTop:20,
    color:'#10B981',
    fontWeight:'bold',
  }

});