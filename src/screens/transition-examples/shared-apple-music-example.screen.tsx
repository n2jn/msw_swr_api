import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Transition from 'react-native-screen-transitions';
import { createBlankStackNavigator } from 'react-native-screen-transitions/blank-stack';

const Stack = createBlankStackNavigator();

type Album = {
  id: string;
  title: string;
  artist: string;
  color: string;
  uri: string;
};

const ALBUMS: Album[] = [
  { id: '1', title: 'Midnight Dreams', artist: 'Luna & The Stars', color: '#6B5B95', uri: 'https://picsum.photos/300/300?random=10' },
  { id: '2', title: 'Electric Waves', artist: 'Neon Pulse', color: '#E94B3C', uri: 'https://picsum.photos/300/300?random=11' },
  { id: '3', title: 'Ocean Breeze', artist: 'Coastal Vibes', color: '#45B7D1', uri: 'https://picsum.photos/300/300?random=12' },
  { id: '4', title: 'Urban Beats', artist: 'City Lights', color: '#F4A460', uri: 'https://picsum.photos/300/300?random=13' },
  { id: '5', title: 'Golden Hour', artist: 'Sunset Avenue', color: '#D4AF37', uri: 'https://picsum.photos/300/300?random=14' },
  { id: '6', title: 'Neon Nights', artist: 'The Synthwave Collective', color: '#FF006E', uri: 'https://picsum.photos/300/300?random=15' },
  { id: '7', title: 'Forest Echoes', artist: 'Nature\'s Symphony', color: '#2D5F3F', uri: 'https://picsum.photos/300/300?random=16' },
  { id: '8', title: 'Cosmic Journey', artist: 'Stargazers', color: '#4B0082', uri: 'https://picsum.photos/300/300?random=17' },
  { id: '9', title: 'Desert Rain', artist: 'Mirage Band', color: '#CD853F', uri: 'https://picsum.photos/300/300?random=18' },
  { id: '10', title: 'Crystal Waters', artist: 'Azure Dreams', color: '#00CED1', uri: 'https://picsum.photos/300/300?random=19' },
  { id: '11', title: 'Velvet Sky', artist: 'The Twilight Singers', color: '#8B4789', uri: 'https://picsum.photos/300/300?random=20' },
  { id: '12', title: 'Thunder Road', artist: 'Storm Chasers', color: '#708090', uri: 'https://picsum.photos/300/300?random=21' },
  { id: '13', title: 'Amber Glow', artist: 'Warm Currents', color: '#FF8C00', uri: 'https://picsum.photos/300/300?random=22' },
  { id: '14', title: 'Midnight Jazz', artist: 'The Blue Note Quartet', color: '#191970', uri: 'https://picsum.photos/300/300?random=23' },
];

const TabBar = ({ focusedIndex, progress }) => {
  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(progress.value, [0, 1], [100, 0]) }],
  }));
  return <Animated.View style={[ style]} />;
};

const LibraryScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>SharedAppleMusic Demo</Text>
        <Text style={styles.subtitle}>Apple Music-style card expansion</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>About this transition</Text>
        <Text style={styles.infoText}>
          • Apple Music-style shared element{'\n'}
          • Card expands to fullscreen{'\n'}
          • Smooth corner radius animation{'\n'}
          • Tap any album to see the effect
        </Text>
      </View>

      <Transition.FlatList
        data={ALBUMS}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }: any) => (
          <Transition.Boundary.Trigger
            id={item.id}
            group={item.id}
            onPress={() => navigation.navigate('Player', { album: item, revealId: item.id })}
            style={styles.albumCard}
          >
            <Transition.Boundary.Target>
              <Image source={{ uri: item.uri }} style={styles.albumArt} />
            </Transition.Boundary.Target>
            <View style={styles.albumInfo}>
              <Text style={styles.albumTitle}>{item.title}</Text>
              <Text style={styles.albumArtist}>{item.artist}</Text>
            </View>
          </Transition.Boundary.Trigger>
        )}
      />
    </SafeAreaView>
  );
};

const PlayerScreen = ({ navigation, route }: any) => {
  const { album } = route.params;

  return (
    <View style={[styles.playerContainer, { backgroundColor: album.color }]}>
      <SafeAreaView style={styles.playerSafe} edges={['top']}>
        <Transition.Boundary.View
          id={album.id}
          group={album.id}
          style={styles.playerContent}
        >
          <Image source={{ uri: album.uri }} style={styles.playerArt} />
          {/* <Text style={styles.playerTitle}>{album.title}</Text>
            <Text style={styles.playerArtist}>{album.artist}</Text>
            <Text style={styles.tapToClose}>Tap to close</Text> */}
        </Transition.Boundary.View>
      </SafeAreaView>
    </View>
  );
};

export const SharedAppleMusicExampleScreen: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Library" component={LibraryScreen}
      options={{
        overlay: TabBar,
        overlayShown: true,
      }}
      />
      {/* <Stack.Screen
        name="Player"
        component={PlayerScreen}
        options={Transition.Presets.SharedAppleMusic({ sharedBoundTag: 'album' })}
      /> */}
      <Stack.Screen
        name="Player"
        component={PlayerScreen}
        options={{
          navigationMaskEnabled: true,
          gestureEnabled: true,
          gestureDirection: ["vertical", "horizontal"],
          gestureProgressMode: "freeform",
          transitionSpec: {
            open: Transition.Specs.DefaultSpec,
            close: Transition.Specs.DefaultSpec,
            },
          screenStyleInterpolator: ({ active, bounds }) => {
            "worklet";

            
            const id = active.route.params?.revealId;
            console.log('id', id);
            if (!id) return null;

            return bounds({ id, method: "size", group: id, space: "absolute" }).navigation.reveal({
              // target: "top",
              borderRadius: 58,
              borderContinuous: true,
              maxSensitivity: 0.8,
              velocityDepth: 0.5,
            });
          },
        }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: { backgroundColor: '#FC3C44', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  infoCard: { backgroundColor: '#FFFFFF', margin: 20, borderRadius: 12, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  infoTitle: { fontSize: 16, fontWeight: 'bold', color: '#212121', marginBottom: 8 },
  infoText: { fontSize: 13, color: '#616161', lineHeight: 20 },
  albumList: { flex: 1, paddingHorizontal: 20 },
  albumCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 12, marginBottom: 16, padding: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  albumArt: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#E0E0E0' },
  albumInfo: { flex: 1, marginLeft: 16, justifyContent: 'center' },
  albumTitle: { fontSize: 18, fontWeight: 'bold', color: '#212121', marginBottom: 4 },
  albumArtist: { fontSize: 14, color: '#757575' },
  playerContainer: { flex: 1 },
  playerSafe: { flex: 1 },
  playerContent: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  playerArt: { width: 280, height: 280, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: 40 },
  playerTitle: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center', marginBottom: 8 },
  playerArtist: { fontSize: 20, color: '#FFFFFF', opacity: 0.9, textAlign: 'center', marginBottom: 40 },
  tapToClose: { fontSize: 14, color: '#FFFFFF', backgroundColor: 'rgba(0,0,0,0.3)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
});
