import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useGigs } from '../context/GigsContext';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';

export default function GigEntryScreen() {
  const { addGig } = useGigs();

  const [date, setDate] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [value, setValue] = useState('');
  const [rating, setRating] = useState('');
  const [notes, setNotes] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSave = async () => {
    setErrorMessage('');
    setSuccessMessage('');

    if (!date.trim() || !title.trim() || !category.trim() || !value.trim() || !rating.trim()) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (date.trim().length !== 10 || date.trim()[4] !== '-' || date.trim()[7] !== '-') {
      setErrorMessage('Date must be formatted as YYYY-MM-DD.');
      return;
    }

    const numericValue = Number(value);
    if (isNaN(numericValue) || numericValue < 0) {
      setErrorMessage('Value must be a valid positive number.');
      return;
    }

    const numericRating = Number(rating);
    if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      setErrorMessage('Rating must be between 1 and 5.');
      return;
    }

    setSubmitting(true);

    const newGig = {
      date: date.trim(),
      title: title.trim(),
      category: category.trim(),
      value: numericValue,
      rating: numericRating,
      notes: notes.trim(),
    };

    const result = await addGig(newGig);

    setSubmitting(false);

    if (result.success) {
      setSuccessMessage('Entry saved!');
      setDate('');
      setTitle('');
      setCategory('');
      setValue('');
      setRating('');
      setNotes('');
    } else {
      setErrorMessage(result.message || 'Could not save gig.');
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.heading}>Add New Gig</Text>
        <Text style={styles.subheading}>Log a completed shift or delivery run</Text>
      </View>

      {errorMessage ? (
        <View style={styles.errorBanner}>
          <Ionicons name="alert-circle-outline" size={18} color="#FCA5A5" />
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      ) : null}

      {successMessage ? (
        <View style={styles.successBanner}>
          <Ionicons name="checkmark-circle-outline" size={18} color="#6EE7B7" />
          <Text style={styles.successText}>{successMessage}</Text>
        </View>
      ) : null}

      <View style={styles.card}>
        <InputField
          label="Date"
          placeholder="2026-02-10"
          value={date}
          onChangeText={setDate}
        />

        <InputField
          label="Title"
          placeholder="Food delivery run"
          value={title}
          onChangeText={setTitle}
        />

        <InputField
          label="Category"
          placeholder="Delivery"
          value={category}
          onChangeText={setCategory}
        />

        <View style={styles.row}>
          <View style={styles.halfField}>
            <InputField
              label="Value ($)"
              placeholder="25.50"
              keyboardType="numeric"
              value={value}
              onChangeText={setValue}
            />
          </View>

          <View style={styles.halfField}>
            <InputField
              label="Rating (1-5)"
              placeholder="5"
              keyboardType="numeric"
              value={rating}
              onChangeText={setRating}
            />
          </View>
        </View>

        <InputField
          label="Notes"
          placeholder="Optional notes"
          value={notes}
          onChangeText={setNotes}
        />

        <View style={styles.btnWrapper}>
          <CustomButton
            title={submitting ? 'Saving...' : 'Add Gig'}
            onPress={handleSave}
            disabled={submitting}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 18,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: 0.2,
  },
  subheading: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#334155',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(248, 113, 113, 0.35)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.35)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  successText: {
    color: '#6EE7B7',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  btnWrapper: {
    marginTop: 8,
  },
});