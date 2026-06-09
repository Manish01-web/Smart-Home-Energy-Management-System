import { View, Text, StyleSheet } from 'react-native';

export default function AdminDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Admin Dashboard
      </Text>

      <Text style={styles.subtitle}>
        Welcome Admin 🚀
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold'
  },

  subtitle: {
    marginTop: 10,
    fontSize: 18
  }
});