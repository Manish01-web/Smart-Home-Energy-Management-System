import React, { useEffect, useState } from 'react';
import { router } from 'expo-router';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function HomeownerScreen() {

  const [data, setData] = useState({
    todayConsumption: 45,
    monthlyConsumption: 870,
    totalDevices: 5,
    energyCost: 5400,
  });

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Homeowner Dashboard
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Today's Consumption
        </Text>

        <Text style={styles.number}>
          {data.todayConsumption} kWh
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Monthly Consumption
        </Text>

        <Text style={styles.number}>
          {data.monthlyConsumption} kWh
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Connected Devices
        </Text>

        <Text style={styles.number}>
          {data.totalDevices}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Energy Cost
        </Text>

        <Text style={styles.number}>
          ₹ {data.energyCost}
        </Text>
      </View>

       <TouchableOpacity
            style={styles.button}
                onPress={() => router.push('/devices')}
        >
            <Text style={styles.buttonText}>
                Manage Devices
            </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/analytics')}
        >
          <Text style={styles.buttonText}>
            Energy Analytics
          </Text>
        </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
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

  label: {
    fontSize: 16,
  },

  number: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
  },

  button: {
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

});