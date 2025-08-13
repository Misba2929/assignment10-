import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useMood } from '../context/MoodContext';
import MoodSelector from '../components/MoodSelector';

export default function LogMoodScreen() {
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const router = useRouter();
  const { addMood } = useMood();

  const handleSave = () => {
    if (!selectedMood) {
      Alert.alert('Select Mood', 'Please select your mood before saving.');
      return;
    }

    // Unlimited mood logging
    addMood(selectedMood, note);

    // Reset form
    setSelectedMood('');
    setNote('');

    // Go back to home
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Select Your Mood</Text>
      <MoodSelector onSelect={setSelectedMood} selected={selectedMood} />
      <TextInput
        placeholder="Add a note..."
        value={note}
        onChangeText={setNote}
        style={styles.input}
      />
      <Button title="Save Mood" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginTop: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
});
