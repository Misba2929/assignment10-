import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const moods = ['😀', '😊', '😐', '😔', '😢'];

type MoodSelectorProps = {
  selected: string | null; // selected mood emoji
  onSelect: (mood: string) => void; // callback when a mood is selected
};

export default function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <View style={styles.row}>
      {moods.map((mood) => (
        <TouchableOpacity key={mood} onPress={() => onSelect(mood)}>
          <Text style={[styles.emoji, selected === mood && styles.selected]}>{mood}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginVertical: 20,
  },
  emoji: {
    fontSize: 40,
    marginHorizontal: 5,
  },
  selected: {
    borderWidth: 2,
    borderColor: 'blue',
    borderRadius: 10,
    padding: 5,
  },
});
