import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';

interface ScreenItem {
  id: string;
  title: string;
  description: string;
  route: string;
  icon: string;
}

const SCREENS: ScreenItem[] = [
  {
    id: 'feed',
    title: 'Feed',
    description: 'Browse posts and reactions',
    route: '/feed',
    icon: '📰',
  },
  {
    id: 'post',
    title: 'Post',
    description: 'View individual post details',
    route: '/post',
    icon: '📝',
  },
  {
    id: 'ticket-scanner',
    title: 'Ticket Scanner',
    description: 'Scan tickets and recognize text with camera',
    route: '/ticket-scanner',
    icon: '📷',
  },
  {
    id: 'price-calculator',
    title: 'Price Calculator',
    description: 'Custom numeric keyboard with expression evaluator',
    route: '/price-calculator',
    icon: '🧮',
  },
  {
    id: 'transitions-demo',
    title: 'Transitions Demo',
    description: 'Explore 8 different screen transitions from react-native-screen-transitions',
    route: '/transitions-demo',
    icon: '✨',
  },
];

export const ScreensListScreen: React.FC = () => {
  const router = useRouter();

  const handlePress = (route: string) => {
    router.push(route as any);
  };

  const renderItem = ({ item }: { item: ScreenItem }) => (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => handlePress(item.route)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{item.icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Available Screens</Text>
      <Text style={styles.headerSubtitle}>
        Tap any screen to navigate
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={SCREENS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listContent: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
    paddingTop: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#757575',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#757575',
    lineHeight: 18,
  },
  arrow: {
    fontSize: 24,
    color: '#BDBDBD',
    marginLeft: 8,
  },
});
