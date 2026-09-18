import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function DashboardScreen({ onNavigate }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gig Tracker</Text>
      <Text style={styles.tagline}>Manage your gig work earnings and performance.</Text>

      <View style={styles.buttonContainer}>
        <CustomButton
          title="Go to Gig Entry"
          onPress={() => onNavigate('Entry')}
        />
        <CustomButton
          title="Go to Gig Metrics"
          variant="secondary"
          onPress={() => onNavigate('Metrics')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonContainer: {
    gap: 12,
  },
});