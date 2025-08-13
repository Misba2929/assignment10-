import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { useMood } from '../context/MoodContext';
import { useRouter } from 'expo-router';

export default function IndexScreen() {
  const { moodEntries } = useMood();
  const router = useRouter();
  const today = new Date().toISOString().split('T')[0];
  const todayMood = moodEntries.find((entry) => entry.date === today);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🌈 Mood Tracker</Text>

      {todayMood ? (
        <Text style={styles.todayMood}>
          Today's Mood: <Text style={styles.moodText}>{todayMood.mood}</Text>
        </Text>
      ) : (
        <TouchableOpacity style={styles.button} onPress={() => router.push('/log-mood')}>
          <Text style={styles.buttonText}>Log Today's Mood</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.buttonSecondary} onPress={() => router.push('/history')}>
        <Text style={styles.buttonText}>📜 View History</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={() => router.push('/stats')}>
        <Text style={styles.buttonText}>📊 View Stats</Text>
      </TouchableOpacity>

      <Text style={styles.subheading}>🕒 Recent Moods:</Text>
      <FlatList
        data={moodEntries.slice(0, 5)}
        keyExtractor={(item) => item.date}
        renderItem={({ item }) => (
          <View style={styles.moodItem}>
            <Text style={styles.moodDate}>{item.date}</Text>
            <Text style={styles.moodDetails}>
              {item.mood} - {item.note}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 20 },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4b0082',
    marginBottom: 20,
    textAlign: 'center', // center me heading
  },
  todayMood: { fontSize: 18, marginBottom: 10, color: '#333', textAlign: 'center' },
  moodText: { fontWeight: 'bold', color: '#ff6347' },
  subheading: { marginTop: 20, fontSize: 20, fontWeight: '600', color: '#6f0679ff' },

  button: {
    backgroundColor: '#6a5acd',
    padding: 12,
    borderRadius: 10,
    marginVertical: 8,
    alignItems: 'center',
  },
  buttonSecondary: {
    backgroundColor: '#ee2cd4ff',
    padding: 12,
    borderRadius: 10,
    marginVertical: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

  moodItem: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  moodDate: { fontSize: 14, fontWeight: 'bold', color: '#555' },
  moodDetails: { fontSize: 16, color: '#333' },
});
