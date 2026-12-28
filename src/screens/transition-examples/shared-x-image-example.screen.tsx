import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Transition, {
  withScreenTransitions,
} from "react-native-screen-transitions";

const NativeStack = createNativeStackNavigator();
const Stack = withScreenTransitions(NativeStack);
const TWEETS = [
  { id: '1', user: '@johndoe', text: 'Beautiful sunset today! 🌅', imageUri: 'https://picsum.photos/600/400?random=20' },
  { id: '2', user: '@janedoe', text: 'Coffee and code ☕', imageUri: 'https://picsum.photos/600/400?random=21' },
  { id: '3', user: '@techguru', text: 'New workspace setup complete! 💻', imageUri: 'https://picsum.photos/600/400?random=22' },
];

const FeedScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>SharedXImage Demo</Text>
        <Text style={styles.subtitle}>X (Twitter)-style image preview</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>About this transition</Text>
        <Text style={styles.infoText}>
          • X (Twitter)-style image expansion{'\n'}
          • Image scales and repositions{'\n'}
          • Background dims smoothly{'\n'}
          • Tap any tweet image to preview
        </Text>
      </View>

      <ScrollView style={styles.feed}>
        {TWEETS.map((tweet) => (
          <View key={tweet.id} style={styles.tweet}>
            <View style={styles.tweetHeader}>
              <Text style={styles.username}>{tweet.user}</Text>
            </View>
            <Text style={styles.tweetText}>{tweet.text}</Text>
            <Transition.Boundary.Trigger
              id="tweet-image"
              group={tweet.id}
              onPress={() => navigation.navigate('ImagePreview', { tweet, tweetId: tweet.id })}
            >
              <Image source={{ uri: tweet.imageUri }} style={styles.tweetImage} />
            </Transition.Boundary.Trigger>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const ImagePreviewScreen = ({ navigation, route }: any) => {
  const { tweet, tweetId } = route.params;

  return (
    <Transition.Boundary.Trigger
      id="tweet-image"
      group={tweetId}
      onPress={() => navigation.goBack()}
      style={styles.previewContainer}
    >
      <View style={styles.previewImageContainer}>
        <Image source={{ uri: tweet.imageUri }} style={styles.previewImage} />
      </View>

      <View style={styles.previewOverlay}>
        <Text style={styles.closeText}>Tap image to close</Text>
      </View>
    </Transition.Boundary.Trigger>
  );
};

export const SharedXImageExampleScreen: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Feed" component={FeedScreen} />
      <Stack.Screen
        name="ImagePreview"
        component={ImagePreviewScreen}
        options={{
          navigationMaskEnabled: true,
          enableTransitions: true,
          gestureEnabled: true,
          transitionSpec: {
            open: Transition.Specs.DefaultSpec,
            close: Transition.Specs.DefaultSpec,
          },
          screenStyleInterpolator: ({ bounds }) => {
            "worklet";

            const revealStyles = bounds({ id: 'tweet-image' }).navigation.reveal() ?? {};

            return {
              content: {
                style: {
                  backgroundColor: 'rgba(0, 0, 0, 0.9)',
                  ...revealStyles,
                },
              },
            };
          },
        }}
      />
      {/* <Stack.Screen
        name="ImagePreview"
        component={ImagePreviewScreen}
        options={Transition.Presets.SharedXImage({ sharedBoundTag: 'tweet-image' })}
      /> */}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { backgroundColor: '#1DA1F2', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },
  infoCard: { backgroundColor: '#F7F9F9', margin: 20, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E1E8ED' },
  infoTitle: { fontSize: 16, fontWeight: 'bold', color: '#14171A', marginBottom: 8 },
  infoText: { fontSize: 13, color: '#657786', lineHeight: 20 },
  feed: { flex: 1 },
  tweet: { backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E1E8ED', padding: 16 },
  tweetHeader: { marginBottom: 8 },
  username: { fontSize: 15, fontWeight: 'bold', color: '#14171A' },
  tweetText: { fontSize: 15, color: '#14171A', marginBottom: 12, lineHeight: 20 },
  tweetImage: { width: '100%', height: 200, borderRadius: 12, backgroundColor: '#E1E8ED' },
  previewContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)' },
  previewImageContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  previewImage: { width: '100%', height: '100%', resizeMode: 'contain' },
  previewOverlay: { position: 'absolute', bottom: 40, left: 0, right: 0, alignItems: 'center' },
  closeText: { fontSize: 14, color: '#FFFFFF', backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
});
