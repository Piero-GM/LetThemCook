import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const steps = [
  'Boil salted water and cook pasta for 8 minutes.',
  'Sauté garlic and cherry tomatoes in olive oil.',
  'Toss in spinach, then combine with drained pasta.',
  'Top with parmesan and black pepper before serving.',
];

export default function RecipeCardScreen() {
  const [stepIndex, setStepIndex] = useState(0);

  const progressLabel = useMemo(
    () => `Step ${stepIndex + 1} of ${steps.length}`,
    [stepIndex],
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.recipeName}>Garlic Tomato Pasta</Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>⏱ 20 min</Text>
          <Text style={styles.meta}>🧂 7 ingredients</Text>
        </View>
      </View>

      <View style={styles.cookMode}>
        <Text style={styles.sectionTitle}>Cook mode</Text>
        <Text style={styles.progress}>{progressLabel}</Text>
        <Text style={styles.stepText}>{steps[stepIndex]}</Text>

        <View style={styles.stepButtons}>
          <Pressable
            onPress={() => setStepIndex((current) => Math.max(0, current - 1))}
            style={[styles.stepButton, stepIndex === 0 && styles.disabledButton]}>
            <Text style={styles.stepButtonText}>Back</Text>
          </Pressable>
          <Pressable
            onPress={() => setStepIndex((current) => Math.min(steps.length - 1, current + 1))}
            style={[
              styles.stepButton,
              stepIndex === steps.length - 1 && styles.disabledButton,
            ]}>
            <Text style={styles.stepButtonText}>Next</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#DFCCB1',
    padding: 20,
    gap: 18,
  },
  card: {
    backgroundColor: '#C4A071',
    borderRadius: 16,
    padding: 18,
    gap: 10,
  },
  recipeName: {
    color: '#846044',
    fontSize: 26,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
  },
  meta: {
    color: '#846044',
    fontSize: 16,
    fontWeight: '600',
  },
  cookMode: {
    flex: 1,
    backgroundColor: '#98A086',
    borderRadius: 16,
    padding: 18,
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: '#DFCCB1',
    fontSize: 22,
    fontWeight: '700',
  },
  progress: {
    color: '#DFCCB1',
    fontSize: 14,
    fontWeight: '600',
  },
  stepText: {
    color: '#DFCCB1',
    fontSize: 18,
    lineHeight: 26,
    flex: 1,
    marginTop: 8,
  },
  stepButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  stepButton: {
    flex: 1,
    backgroundColor: '#A76D5E',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.55,
  },
  stepButtonText: {
    color: '#DFCCB1',
    fontSize: 16,
    fontWeight: '700',
  },
});
