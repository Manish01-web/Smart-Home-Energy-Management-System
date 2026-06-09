import React, { useEffect, useState } from 'react';
import { getInstallations } from '../src/services/technicianApi';

import {
  ScrollView,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import {
  getDevices,
  getTotalPower,
} from '../src/services/technicianApi';

export default function TechnicianScreen() {

  const [stats, setStats] = useState({
    totalDevices: 0,
    onlineDevices: 0,
    offlineDevices: 0,
    totalPower: 0,
  });

  useEffect(() => {
    loadData();
    loadInstallations();
  }, []);

  const loadData = async () => {
    try {

      const devicesResponse =
        await getDevices();

      const devices =
        devicesResponse.data.devices || [];

      const powerResponse =
        await getTotalPower();

      const onlineDevices =
        devices.filter(
          (d: any) => d.isOnline
        ).length;

      const offlineDevices =
        devices.length - onlineDevices;

      setStats({
        totalDevices: devices.length,
        onlineDevices,
        offlineDevices,
        totalPower:
          powerResponse.data.totalPower || 0,
      });

    } catch(error) {
      console.log(error);
    }
  };

  const loadInstallations = async () => {
  try {
    const response = await getInstallations();

    console.log('INSTALLATIONS:', response.data);

  } catch (error) {
    console.log('INSTALLATION ERROR:', error);
  }
};

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Technician Dashboard
      </Text>

      <View style={styles.card}>
        <Text>Total Devices</Text>
        <Text style={styles.number}>
          {stats.totalDevices}
        </Text>
      </View>

      <View style={styles.card}>
        <Text>Online Devices</Text>
        <Text style={styles.number}>
          {stats.onlineDevices}
        </Text>
      </View>

      <View style={styles.card}>
        <Text>Offline Devices</Text>
        <Text style={styles.number}>
          {stats.offlineDevices}
        </Text>
      </View>

      <View style={styles.card}>
        <Text>Total Power</Text>
        <Text style={styles.number}>
          {stats.totalPower} W
        </Text>
      </View>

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
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
  },

  number: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
  },

});