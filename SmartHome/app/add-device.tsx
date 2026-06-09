import React, { useState } from 'react';
import { router } from 'expo-router';
import { Picker } from '@react-native-picker/picker';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { createDevice } from '../src/services/deviceApi';

export default function AddDeviceScreen() {

  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [powerRating, setPowerRating] = useState('');

  const handleAddDevice = async () => {

    try {

        if (!type) {
            alert('Please select a device type');
            return;
        }

      const data = {
        name,
        type,
        location,
        description,
        powerRating: parseFloat(powerRating),
        status: 'active',
      };

      const response = await createDevice(data);

      console.log(response.data);

      alert('Device Added Successfully');

      router.back();

    } catch(error: any) {

      console.log('ADD DEVICE ERROR: ', error.response?.data);
      console.log('STATUS: ', error.response?.status);
      alert('Failed To Add Device');

    }
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Add Device
      </Text>

      <TextInput
        placeholder="Device Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <View style={styles.pickerContainer}>
  <Picker
    selectedValue={type}
    onValueChange={(itemValue) =>
      setType(itemValue)
    }
  >
    <Picker.Item
      label="Select Device Type"
      value=""
    />

    <Picker.Item
      label="Light"
      value="Light"
    />

    <Picker.Item
      label="AC"
      value="AC"
    />

    <Picker.Item
      label="Fridge"
      value="Fridge"
    />

    <Picker.Item
      label="TV"
      value="TV"
    />

    <Picker.Item
      label="Custom"
      value="Custom"
    />
  </Picker>
</View>

      <TextInput
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
        style={styles.input}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <TextInput
        placeholder="Power Rating (W)"
        value={powerRating}
        onChangeText={setPowerRating}
        keyboardType="numeric"
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddDevice}
      >
        <Text style={styles.buttonText}>
          Add Device
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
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
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

  pickerContainer: {
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 10,
  marginBottom: 15,
},
});