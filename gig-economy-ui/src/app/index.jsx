import { StyleSheet, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Gig Tracker Dashboard</Text>
      <Text style={styles.subtitle}>
        Welcome to the Gig Tracker Dashboard! Here you can log new gigs, view your shift history, and track your performance metrics across all your gig platforms.
      </Text>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push('/gig-entry')}
      >
        <Text style={styles.buttonText}>Log New Gig</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.secondaryButton]} 
        onPress={() => router.push('/gig-list')}
      >
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>View Shift History</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.secondaryButton]} 
        onPress={() => router.push('/gig-metrics')}
      >
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>View Metrics</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    flexGrow: 1,
    justifyContent: 'center',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#e5e5ea',
  },
  secondaryButtonText: {
    color: '#333',
  },
});