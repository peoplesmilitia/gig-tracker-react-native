import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

// This renders the home screen with the app title, description, and navigation buttons.
export default function DashboardScreen({ onNavigate }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gig Tracker</Text>
      <Text style={styles.tagline}>
        Track earnings, log shifts, and view performance metrics across all your gig platforms in one place.
      </Text>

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

// This centers the content on the screen and sets up the text size and button spacing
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
    fontSize: 15,
    lineHeight: 22,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 12,
  },
  buttonContainer: {
    gap: 12,
  },
});