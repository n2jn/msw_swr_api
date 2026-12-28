import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createBlankStackNavigator } from 'react-native-screen-transitions/blank-stack';
import Transition from 'react-native-screen-transitions';

const Stack = createBlankStackNavigator();

const ListScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>SlideFromTop Demo</Text>
        <Text style={styles.subtitle}>Test the transition!</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>About this transition</Text>
          <Text style={styles.infoText}>
            • Slides screen in from the top{'\n'}
            • Supports vertical gesture to dismiss{'\n'}
            • Uses translateY animation{'\n'}
            • Gesture direction: vertical-inverted
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('Detail')}
        >
          <Text style={styles.buttonText}>Open Detail Screen →</Text>
        </Pressable>

        <View style={styles.instructionCard}>
          <Text style={styles.instructionTitle}>Try it!</Text>
          <Text style={styles.instructionText}>
            Tap the button above to see the SlideFromTop transition.
            Then swipe down to dismiss!
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const DetailScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.detailContainer} edges={['top']}>
      <View style={styles.detailHeader}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>
        <Text style={styles.detailTitle}>Detail Screen</Text>
        <Text style={styles.detailSubtitle}>This slid from the top!</Text>
      </View>

      <View style={styles.detailContent}>
        <View style={styles.demoCard}>
          <Text style={styles.demoTitle}>Success!</Text>
          <Text style={styles.demoText}>
            The screen animated from the top. Try swiping down anywhere on the screen to dismiss with a gesture.
          </Text>
        </View>

        <View style={styles.codeCard}>
          <Text style={styles.codeTitle}>Configuration Used</Text>
          <Text style={styles.codeText}>
{`Transition.Presets.SlideFromTop({
  gestureEnabled: true,
  gestureDirection: "vertical-inverted",
  screenStyleInterpolator: ({ progress, layouts }) => ({
    content: {
      style: {
        transform: [{
          translateY: interpolate(
            progress,
            [0, 1, 2],
            [-height, 0, height]
          )
        }]
      }
    }
  })
})`}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export const SlideFromTopExampleScreen: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="List"
        component={ListScreen}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={Transition.Presets.SlideFromTop()}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E3F2FD' },
  header: { backgroundColor: '#2196F3', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  content: { flex: 1, padding: 20 },
  infoCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  infoTitle: { fontSize: 18, fontWeight: 'bold', color: '#212121', marginBottom: 12 },
  infoText: { fontSize: 14, color: '#616161', lineHeight: 22 },
  button: { backgroundColor: '#2196F3', borderRadius: 12, padding: 16, alignItems: 'center', marginBottom: 20, shadowColor: '#2196F3', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  buttonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  instructionCard: { backgroundColor: '#FFF9C4', borderRadius: 12, padding: 20, borderWidth: 2, borderColor: '#FBC02D' },
  instructionTitle: { fontSize: 16, fontWeight: 'bold', color: '#F57F17', marginBottom: 8 },
  instructionText: { fontSize: 14, color: '#F57F17', lineHeight: 20 },
  detailContainer: { flex: 1, backgroundColor: '#BBDEFB' },
  detailHeader: { backgroundColor: '#1976D2', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  backButton: { marginBottom: 12 },
  backButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: '600' },
  detailTitle: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  detailSubtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  detailContent: { flex: 1, padding: 20 },
  demoCard: { backgroundColor: '#4CAF50', borderRadius: 12, padding: 20, marginBottom: 20 },
  demoTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  demoText: { fontSize: 14, color: '#FFFFFF', lineHeight: 20 },
  codeCard: { backgroundColor: '#263238', borderRadius: 12, padding: 16 },
  codeTitle: { fontSize: 14, fontWeight: 'bold', color: '#4CAF50', marginBottom: 12 },
  codeText: { fontSize: 11, color: '#B0BEC5', fontFamily: 'monospace', lineHeight: 16 },
});
