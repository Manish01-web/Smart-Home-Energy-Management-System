import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function InstallationsAdminScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Installation Management
      </Text>

      <View style={styles.card}>
        <Text>Total Installations</Text>
        <Text style={styles.number}>0</Text>
      </View>

      <View style={styles.card}>
        <Text>Pending Installations</Text>
        <Text style={styles.number}>0</Text>
      </View>

      <View style={styles.card}>
        <Text>Completed Installations</Text>
        <Text style={styles.number}>0</Text>
      </View>
    </View>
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