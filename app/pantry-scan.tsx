import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const detectedIngredients = ['Eggs', 'Spinach', 'Tomatoes'];
const matchingRecipes = ['Spinach Omelet', 'Tomato Egg Stir Fry', 'Veggie Fried Rice'];

export default function PantryScanScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.heading}>Camera access is needed to scan your pantry.</Text>
        <Pressable onPress={requestPermission} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Allow camera</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cameraWrapper}>
        <CameraView style={StyleSheet.absoluteFill} facing={facing} />
      </View>

      <View style={styles.resultsCard}>
        <Text style={styles.heading}>Detected ingredients</Text>
        <Text style={styles.matchText}>{detectedIngredients.join(' • ')}</Text>

        <Text style={[styles.heading, { marginTop: 14 }]}>Matching recipes</Text>
        {matchingRecipes.map((recipe) => (
          <Text key={recipe} style={styles.recipeMatch}>
            ✓ {recipe}
          </Text>
        ))}
      </View>

      <Pressable
        style={styles.primaryButton}
        onPress={() => setFacing((current) => (current === 'back' ? 'front' : 'back'))}>
        <Text style={styles.primaryButtonText}>Flip camera</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#DFCCB1',
    padding: 16,
    gap: 14,
  },
  centered: {
    justifyContent: 'center',
  },
  cameraWrapper: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#C4A071',
  },
  resultsCard: {
    backgroundColor: '#C4A071',
    borderRadius: 16,
    padding: 14,
  },
  heading: {
    color: '#846044',
    fontSize: 20,
    fontWeight: '700',
  },
  matchText: {
    color: '#98A086',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
  },
  recipeMatch: {
    color: '#98A086',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6,
  },
  primaryButton: {
    backgroundColor: '#A76D5E',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#DFCCB1',
    fontSize: 16,
    fontWeight: '700',
  },
});
