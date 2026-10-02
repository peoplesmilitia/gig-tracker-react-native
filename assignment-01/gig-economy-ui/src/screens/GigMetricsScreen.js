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
          <MetricCard title="Average Rating" value="5 / 5" subtitle="Customer Score" />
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

// This offsets the layout slightly from the top and formats the grid spacing
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    padding: 16,
    paddingTop: 105,
  },
  header: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  cardContainer: {
    width: '49%',
    marginBottom: 16,
  },
  footer: {
    marginTop: 4,
  },
});