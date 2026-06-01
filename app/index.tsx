import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const moods = ['Quick fix', 'Use what I have', 'Comfort food', 'Impress someone'];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>What are you in the mood for?</Text>
      <View style={styles.grid}>
        {moods.map((mood) => (
          <Link key={mood} href="/recipe-card" asChild>
            <Pressable style={styles.card}>
              <Text style={styles.cardText}>{mood}</Text>
            </Pressable>
          </Link>
        ))}
      </View>

      <Link href="/pantry-scan" asChild>
        <Pressable style={styles.ctaButton}>
          <Text style={styles.ctaText}>Scan your fridge</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#DFCCB1',
    padding: 20,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#846044',
    marginTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  card: {
    width: '48%',
    minHeight: 110,
    borderRadius: 16,
    backgroundColor: '#C4A071',
    padding: 14,
    justifyContent: 'center',
    marginBottom: 6,
  },
  cardText: {
    color: '#846044',
    fontSize: 18,
    fontWeight: '600',
  },
  ctaButton: {
    backgroundColor: '#A76D5E',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 8,
  },
  ctaText: {
    color: '#DFCCB1',
    fontSize: 18,
    fontWeight: '700',
  },
});
