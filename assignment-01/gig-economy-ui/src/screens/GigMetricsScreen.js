import { View, Text, StyleSheet, ScrollView, StatusBar } from 'react-native';
import MetricCard from '../components/MetricCard';
import CustomButton from '../components/CustomButton';

// This displays static metric cards
export default function GigMetricsScreen({ onNavigate }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Gig Metrics</Text>
      
      <View style={styles.grid}>
        <View style={styles.cardContainer}>
          <MetricCard title="Total Gigs" value="12" subtitle="This Month" />
        </View>
        <View style={styles.cardContainer}>
          <MetricCard title="Total Earnings" value="$3,450.00" subtitle="Gross Income" />
        </View>
        <View style={styles.cardContainer}>
          <MetricCard title="Average Rating" value="5.0 / 5" subtitle="Customer Score" />
        </View>
        <View style={styles.cardContainer}>
          <MetricCard title="Most Common" value="Web Design" subtitle="Primary Category" />
        </View>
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
    padding: 14,
    paddingTop: (StatusBar.currentHeight || 20) + 28,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardContainer: {
    width: '49.5%',
    marginBottom: 16,
  },
  footer: {
    marginTop: 10,
  },
});