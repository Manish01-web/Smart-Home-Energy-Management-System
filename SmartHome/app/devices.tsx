import React, { useState, useEffect } from 'react';
import { router } from 'expo-router';

import {
  getDevices,
  toggleDevice
} from '../src/services/deviceApi';

import {
  View,
  Text,
  FlatList,
  Switch,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function DevicesScreen() {

  const [devices, setDevices] = useState<any[]>([]);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      const response = await getDevices();

      console.log(response.data);

      setDevices(response.data.devices);
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggle = async (id: number) => {
    try {

      await toggleDevice(id);

      loadDevices();

    } catch(error) {
      console.log(error);
    }
  };

  return (
  <View style={{ flex: 1 }}>

    <FlatList
      data={devices}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ padding: 20 }}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname:'/device-details',
              params:{
                name:item.name,
                powerRating:item.powerRating,
                status:item.status,
                type:item.type,
                location:item.location,
              }
            })
          }
        >       
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text>
              Power: {item.powerRating} W
            </Text>

            <View style={styles.row}>
              <Text>
                {item.isOnline? 'Online' : 'Offline'}
              </Text>

              <Switch value={item.isOnline}
                onValueChange={() => handleToggle(item.id)}
              />
            </View>
          </View>
        </TouchableOpacity>
      )}
    />

    <TouchableOpacity
      style={styles.button}
      onPress={() => router.push('/add-device')}
    >
      <Text style={styles.buttonText}>
        Add Device
      </Text>
    </TouchableOpacity>

  </View>
);
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f4f4f4',
    padding: 20,
    marginBottom: 15,
    borderRadius: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  button: {
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 10,
    margin: 20,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});