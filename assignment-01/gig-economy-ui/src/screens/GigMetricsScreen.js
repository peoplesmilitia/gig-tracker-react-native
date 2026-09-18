import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar } from 'react-native';
import MetricCard from '../components/MetricCard';
import CustomButton from '../components/CustomButton';

// This displays static metric cards
export default function GigMetricsScreen({ onNavigate }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Gig Metrics</Text>
      
      <View style={styles.grid}>
        <MetricCard title="Total Gigs" value="24" subtitle="This Month" />
        <MetricCard title="Total Earnings" value="$1,280.50" subtitle="Gross Income" />
        <MetricCard title="Average Rating" value="4.8 / 5" subtitle="Customer Score" />
        <MetricCard title="Most Common" value="Courier" subtitle="Primary Category" />
      </View>

      <View style={styles.footer}>
        <CustomButton title="Back to Dashboard" variant="secondary" onPress={() => onNavigate('Dashboard')} />
      </View>
    </ScrollView>
  );
}

// This configures status bar spacing and uses flex wrapping to format the cards
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 20,
    paddingTop: (StatusBar.currentHeight || 20) + 16,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 20,
  },
  footer: {
    marginTop: 10,
  },
});