import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useMood } from '../context/MoodContext';

export default function HistoryScreen() {
  const { moodEntries } = useMood();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mood History</Text>
      <FlatList
        data={moodEntries}
        keyExtractor={(item) => item.date}
        renderItem={({ item }) => (
          <Text>{item.date}: {item.mood} {item.note && `- ${item.note}`}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  heading: { fontSize: 22, marginBottom: 10 },
});
