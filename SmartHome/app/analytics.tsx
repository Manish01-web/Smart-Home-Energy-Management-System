import React, { useEffect, useState } from 'react';
import { getAnalyticsSummary } from '../src/services/analyticsApi';
import { Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

import {
  ScrollView,
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function AnalyticsScreen() {

  const [analytics, setAnalytics] = useState<any>(null);

useEffect(() => {
  loadAnalytics();
}, []);

const loadAnalytics = async () => {
  try {
    const response = await getAnalyticsSummary();

    console.log('ANALYTICS:', response.data);

    setAnalytics(response.data);

  } catch (error) {
    console.log(error);
  }
};

if (!analytics) {
  return (
    <View style={{
      flex:1,
      justifyContent:'center',
      alignItems:'center'
    }}>
      <Text>Loading...</Text>
    </View>
  );
}

const chartData = {
  labels: analytics.timeline
    .slice(-7)
    .map((item: any) =>
      item.time.replace('May ', '')
    ),

  datasets: [
    {
      data: analytics.timeline
        .slice(-7)
        .map((item: any) => item.energy),
    },
  ],
};

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Energy Analytics
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Today's Usage
        </Text>

        <Text style={styles.number}>
          {analytics.averageDailyKwh} kWh
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Monthly Usage
        </Text>

        <Text style={styles.number}>
          {analytics.totalEnergyKwh} kWh
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Total Usage
        </Text>

        <Text style={styles.number}>
          {analytics.totalEnergyKwh} kWh
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Estimated Cost
        </Text>

        <Text style={styles.number}>
          ₹ {analytics.estimatedCostRs}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Connected Devices
        </Text>

        <Text style={styles.number}>
          {analytics.activeDevices}
        </Text>
      </View>

      <View style={styles.card}>
  <Text style={styles.label}>
    Peak Hour
  </Text>

  <Text style={styles.number}>
    {analytics.peakHour}
  </Text>
</View>

<View style={styles.card}>

  <Text style={styles.label}>
    Last 7 Days Usage
  </Text>

  <LineChart
    data={chartData}
    width={Dimensions.get('window').width - 80}
    height={220}
    yAxisSuffix="kWh"
    chartConfig={{
      backgroundGradientFrom: '#fff',
      backgroundGradientTo: '#fff',
      decimalPlaces: 2,
      color: (opacity = 1) =>
        `rgba(16,185,129,${opacity})`,
    }}
    bezier
  />

</View>

<Text
  style={{
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  }}
>
  Top Devices
</Text>

{analytics.topDevices.map((device: any) => (
  <View
    key={device.deviceId}
    style={styles.card}
  >
    <Text style={styles.name}>
      {device.deviceName}
    </Text>

    <Text>
      Energy: {device.energyKwh.toFixed(2)} kWh
    </Text>

    <Text>
      Cost: ₹ {device.costRs.toFixed(2)}
    </Text>

    <Text>
      Usage: {device.percentage}%
    </Text>

  </View>

))}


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

  name: {
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 20,
},

});