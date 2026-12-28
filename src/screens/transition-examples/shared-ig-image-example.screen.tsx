import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createBlankStackNavigator } from 'react-native-screen-transitions/blank-stack';
import Transition from 'react-native-screen-transitions';

const Stack = createBlankStackNavigator();
const { width } = Dimensions.get('window');
const imageSize = (width - 40) / 3;

const SAMPLE_IMAGES = [
  { id: '1', uri: 'https://picsum.photos/400/400?random=1' },
  { id: '2', uri: 'https://picsum.photos/400/400?random=2' },
  { id: '3', uri: 'https://picsum.photos/400/400?random=3' },
  { id: '4', uri: 'https://picsum.photos/400/400?random=4' },
  { id: '5', uri: 'https://picsum.photos/400/400?random=5' },
  { id: '6', uri: 'https://picsum.photos/400/400?random=6' },
  { id: '7', uri: 'https://picsum.photos/400/400?random=7' },
  { id: '8', uri: 'https://picsum.photos/400/400?random=8' },
  { id: '9', uri: 'https://picsum.photos/400/400?random=9' },
];

const GridScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>SharedIGImage Demo</Text>
        <Text style={styles.subtitle}>Instagram-style photo grid</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>About this transition</Text>
        <Text style={styles.infoText}>
          • Instagram-style shared element transition{'\n'}
          • Image zooms from grid to fullscreen{'\n'}
          • Smooth position and scale animation{'\n'}
          • Tap any image to see the effect
        </Text>
      </View>

      <FlatList
        data={SAMPLE_IMAGES}
        numColumns={3}
        contentContainerStyle={styles.grid}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Transition.Boundary.Trigger
            id="image"
            group={item.id}
            onPress={() => navigation.navigate('Detail', { imageId: item.id, imageUri: item.uri })}
          >
            <Image source={{ uri: item.uri }} style={styles.gridImage} />
          </Transition.Boundary.Trigger>
        )}
      />
    </SafeAreaView>
  );
};

const DetailScreen = ({ navigation, route }: any) => {
  const { imageUri, imageId } = route.params;

  return (
    <SafeAreaView style={styles.detailContainer} edges={['top']}>
      <Transition.Boundary.View
        id="image"
        group={imageId}
        style={styles.fullImageContainer}
      >
        <Transition.Boundary.Trigger
          id="image"
          group={imageId}
          onPress={() => navigation.goBack()}
          style={{ flex: 1 }}
        >
          <Image source={{ uri: imageUri }} style={styles.fullImage} />
        </Transition.Boundary.Trigger>
      </Transition.Boundary.View>

      <View style={styles.detailOverlay}>
        <Text style={styles.closeText}>Tap image to close</Text>
      </View>
    </SafeAreaView>
  );
};

export const SharedIGImageExampleScreen: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Grid" component={GridScreen} />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={Transition.Presets.SharedIGImage({ sharedBoundTag: 'image' })}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: { backgroundColor: '#E1306C', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  infoCard: { backgroundColor: '#FFFFFF', margin: 20, borderRadius: 12, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  infoTitle: { fontSize: 16, fontWeight: 'bold', color: '#212121', marginBottom: 8 },
  infoText: { fontSize: 13, color: '#616161', lineHeight: 20 },
  grid: { paddingHorizontal: 10 },
  gridImage: { width: imageSize, height: imageSize, margin: 5, borderRadius: 4, backgroundColor: '#E0E0E0' },
  detailContainer: { flex: 1, backgroundColor: '#000000' },
  fullImageContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  fullImage: { width: '100%', height: '100%', resizeMode: 'contain' },
  detailOverlay: { position: 'absolute', bottom: 40, left: 0, right: 0, alignItems: 'center' },
  closeText: { fontSize: 14, color: '#FFFFFF', backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
});
