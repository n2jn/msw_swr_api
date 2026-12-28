import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export const SharedElementInfoScreen: React.FC = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Shared Element Transitions</Text>
        <Text style={styles.subtitle}>Advanced transitions requiring setup</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>About Shared Elements</Text>
          <Text style={styles.infoText}>
            Shared element transitions create smooth animations between two screens by "morphing" a common element. These require additional setup with bounds API.
          </Text>
        </View>

        <View style={styles.transitionCard}>
          <Text style={styles.transitionTitle}>1. SharedIGImage</Text>
          <Text style={styles.transitionDescription}>
            Instagram-style image viewer with zoom and gestures
          </Text>
          <View style={styles.featureList}>
            <Text style={styles.featureItem}>• Zoom from thumbnail to fullscreen</Text>
            <Text style={styles.featureItem}>• Supports horizontal and vertical gestures</Text>
            <Text style={styles.featureItem}>• Black backdrop with opacity fade</Text>
            <Text style={styles.featureItem}>• Drag to dismiss in any direction</Text>
            <Text style={styles.featureItem}>• Border radius animation</Text>
          </View>
        </View>

        <View style={styles.transitionCard}>
          <Text style={styles.transitionTitle}>2. SharedAppleMusic</Text>
          <Text style={styles.transitionDescription}>
            Apple Music-style now playing transition
          </Text>
          <View style={styles.featureList}>
            <Text style={styles.featureItem}>• Mini player to fullscreen morph</Text>
            <Text style={styles.featureItem}>• Drop shadow increases with drag</Text>
            <Text style={styles.featureItem}>• Bi-directional gesture support</Text>
            <Text style={styles.featureItem}>• Previous screen scales down</Text>
            <Text style={styles.featureItem}>• Anchor point: top</Text>
          </View>
        </View>

        <View style={styles.transitionCard}>
          <Text style={styles.transitionTitle}>3. SharedXImage</Text>
          <Text style={styles.transitionDescription}>
            X (Twitter)-style image viewer
          </Text>
          <View style={styles.featureList}>
            <Text style={styles.featureItem}>• Vertical swipe to dismiss</Text>
            <Text style={styles.featureItem}>• Zoom from feed to fullscreen</Text>
            <Text style={styles.featureItem}>• Black background fade</Text>
            <Text style={styles.featureItem}>• Border radius animation (12 → 0)</Text>
            <Text style={styles.featureItem}>• Only vertical gestures allowed</Text>
          </View>
        </View>

        <View style={styles.requirementCard}>
          <Text style={styles.requirementTitle}>Implementation Requirements</Text>
          <Text style={styles.requirementText}>
            All shared element transitions require:{'\n\n'}
            1. <Text style={styles.bold}>sharedBoundTag</Text> parameter{'\n'}
            2. <Text style={styles.bold}>RegisterBounds</Text> provider setup{'\n'}
            3. <Text style={styles.bold}>Tagged elements</Text> on both screens{'\n'}
            4. <Text style={styles.bold}>Bounds accessor</Text> in interpolator{'\n\n'}
            These transitions use the Bounds API to calculate element positions and smoothly animate between them.
          </Text>
        </View>

        <View style={styles.codeCard}>
          <Text style={styles.codeTitle}>Example Usage</Text>
          <Text style={styles.codeText}>
            {`// In your screen options:
options={{
  ...SharedIGImage({
    sharedBoundTag: "image-123"
  })
}}

// In your component:
<RegisterBounds id="image-123">
  <Image source={...} />
</RegisterBounds>`}
          </Text>
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Note</Text>
          <Text style={styles.noteText}>
            Full implementation of shared element transitions requires modifying both the source and destination screens. These are advanced patterns best demonstrated in a complete example app.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#673AB7',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  backButton: {
    marginBottom: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#616161',
    lineHeight: 22,
  },
  transitionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  transitionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 6,
  },
  transitionDescription: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  featureList: {
    marginTop: 8,
  },
  featureItem: {
    fontSize: 13,
    color: '#616161',
    lineHeight: 20,
    marginBottom: 4,
  },
  requirementCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  requirementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 12,
  },
  requirementText: {
    fontSize: 13,
    color: '#1565C0',
    lineHeight: 20,
  },
  bold: {
    fontWeight: 'bold',
  },
  codeCard: {
    backgroundColor: '#263238',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  codeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 12,
  },
  codeText: {
    fontSize: 11,
    color: '#B0BEC5',
    fontFamily: 'monospace',
    lineHeight: 16,
  },
  noteCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 8,
  },
  noteText: {
    fontSize: 13,
    color: '#E65100',
    lineHeight: 20,
  },
});
