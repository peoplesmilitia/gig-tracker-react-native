import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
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
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Add New Gig</Text>

      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      {successMessage ? <Text style={styles.successText}>{successMessage}</Text> : null}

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

      <InputField
        label="Value ($)"
        placeholder="25.50"
        keyboardType="numeric"
        value={value}
        onChangeText={setValue}
      />

      <InputField
        label="Rating (1-5)"
        placeholder="5"
        keyboardType="numeric"
        value={rating}
        onChangeText={setRating}
      />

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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1e293b',
  },
  errorText: {
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
    textAlign: 'center',
  },
  successText: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
    textAlign: 'center',
  },
  btnWrapper: {
    marginTop: 12,
  },
});