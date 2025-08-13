import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useMood } from '../context/MoodContext';

export default function StatsScreen() {
  const { moodEntries } = useMood();

  const counts = moodEntries.reduce<Record<string, number>>((acc: { [x: string]: any; }, item: { mood: string | number; }) => {
    acc[item.mood] = (acc[item.mood] || 0) + 1;
    return acc;
  }, {});

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mood Stats</Text>
      {Object.entries(counts).map(([mood, count]) => (
        <Text key={mood}>
          {mood}: {count as number} times
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
