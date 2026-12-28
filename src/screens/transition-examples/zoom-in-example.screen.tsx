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
        <Text style={styles.title}>ZoomIn Demo</Text>
        <Text style={styles.subtitle}>Test the transition!</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>About this transition</Text>
          <Text style={styles.infoText}>
            • Zooms screen in from 0.5x to 1x scale{'\n'}
            • Fades opacity from 0 to 1{'\n'}
            • No gesture support{'\n'}
            • Perfect for modal-style presentations
          </Text>
        </View>

        <Pressable style={styles.button} onPress={() => navigation.navigate('Detail')}>
          <Text style={styles.buttonText}>Open Detail Screen →</Text>
        </Pressable>

        <View style={styles.instructionCard}>
          <Text style={styles.instructionTitle}>Note</Text>
          <Text style={styles.instructionText}>This transition doesn't support gestures. Use the back button to dismiss.</Text>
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
        <Text style={styles.detailSubtitle}>This zoomed in!</Text>
      </View>

      <View style={styles.detailContent}>
        <View style={styles.demoCard}>
          <Text style={styles.demoTitle}>Success!</Text>
          <Text style={styles.demoText}>The screen zoomed and faded in. Press back to see the reverse animation!</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export const ZoomInExampleScreen: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="List" component={ListScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} options={Transition.Presets.ZoomIn()} />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E8F5E9' },
  header: { backgroundColor: '#4CAF50', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  content: { flex: 1, padding: 20 },
  infoCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, marginBottom: 20 },
  infoTitle: { fontSize: 18, fontWeight: 'bold', color: '#212121', marginBottom: 12 },
  infoText: { fontSize: 14, color: '#616161', lineHeight: 22 },
  button: { backgroundColor: '#4CAF50', borderRadius: 12, padding: 16, alignItems: 'center', marginBottom: 20 },
  buttonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  instructionCard: { backgroundColor: '#E1F5FE', borderRadius: 12, padding: 20, borderWidth: 2, borderColor: '#03A9F4' },
  instructionTitle: { fontSize: 16, fontWeight: 'bold', color: '#01579B', marginBottom: 8 },
  instructionText: { fontSize: 14, color: '#01579B', lineHeight: 20 },
  detailContainer: { flex: 1, backgroundColor: '#C8E6C9' },
  detailHeader: { backgroundColor: '#388E3C', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  backButton: { marginBottom: 12 },
  backButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: '600' },
  detailTitle: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  detailSubtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  detailContent: { flex: 1, padding: 20 },
  demoCard: { backgroundColor: '#2196F3', borderRadius: 12, padding: 20 },
  demoTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  demoText: { fontSize: 14, color: '#FFFFFF', lineHeight: 20 },
});
