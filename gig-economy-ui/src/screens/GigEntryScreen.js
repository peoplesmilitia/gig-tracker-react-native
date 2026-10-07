import { useState } from 'react';
import { ScrollView, Text, StyleSheet, View, StatusBar } from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';

// This renders the form UI for entering gig details with static initial values
export default function GigEntryScreen({ onNavigate }) {
  const [date, setDate] = useState('2026-09-21');
  const [jobTitle, setJobTitle] = useState('Website Landing Page');
  const [category, setCategory] = useState('Web Design');
  const [value, setValue] = useState('450.00');
  const [rating, setRating] = useState('5/5');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>New Gig Entry</Text>
      
      <InputField label="Date" placeholder="YYYY-MM-DD" value={date} onChangeText={setDate} />
      <InputField label="Job Title" placeholder="e.g. Website Landing Page" value={jobTitle} onChangeText={setJobTitle} />
      <InputField label="Category" placeholder="e.g. Web Design, Mobile Dev" value={category} onChangeText={setCategory} />
      <InputField label="Value ($)" placeholder="0.00" value={value} onChangeText={setValue} keyboardType="numeric" />
      <InputField label="Rating / Satisfaction" placeholder="e.g. 5/5" value={rating} onChangeText={setRating} />

      <View style={styles.actions}>
        <CustomButton title="Save Entry" onPress={() => {}} />
        <CustomButton title="Back to Dashboard" variant="secondary" onPress={() => onNavigate('Dashboard')} />
      </View>
    </ScrollView>
  );
}

// This sets up scroll view padding and top spacing to avoid overlapping the Android status bar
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
  actions: {
    marginTop: 10,
    gap: 8,
  },
});