import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

interface TransitionItem {
  id: string;
  name: string;
  description: string;
  category: 'Basic' | 'Shared Element' | 'Interactive';
  requiresSharedTag: boolean;
  route?: string;
}

const TRANSITIONS: TransitionItem[] = [
  {
    id: 'slide-from-top',
    name: 'SlideFromTop',
    description: 'Slides screen in from the top with vertical gesture support',
    category: 'Basic',
    requiresSharedTag: false,
    route: '/slide-from-top-example',
  },
  {
    id: 'slide-from-bottom',
    name: 'SlideFromBottom',
    description: 'Slides screen in from the bottom with vertical gesture support',
    category: 'Basic',
    requiresSharedTag: false,
    route: '/slide-from-bottom-example',
  },
  {
    id: 'zoom-in',
    name: 'ZoomIn',
    description: 'Zooms screen in/out with opacity fade (no gesture)',
    category: 'Basic',
    requiresSharedTag: false,
    route: '/zoom-in-example',
  },
  {
    id: 'draggable-card',
    name: 'DraggableCard',
    description: 'Card that can be dragged horizontally and vertically with scale',
    category: 'Interactive',
    requiresSharedTag: false,
    route: '/draggable-card-example',
  },
  {
    id: 'elastic-card',
    name: 'ElasticCard',
    description: 'Bidirectional elastic card with customizable elastic factor',
    category: 'Interactive',
    requiresSharedTag: false,
    route: '/elastic-card-example',
  },
  {
    id: 'shared-ig-image',
    name: 'SharedIGImage',
    description: 'Instagram-style shared image zoom with gesture support',
    category: 'Shared Element',
    requiresSharedTag: true,
    route: '/shared-ig-image-example',
  },
  {
    id: 'shared-apple-music',
    name: 'SharedAppleMusic',
    description: 'Apple Music-style shared element with drop shadows and gestures',
    category: 'Shared Element',
    requiresSharedTag: true,
    route: '/shared-apple-music-example',
  },
  {
    id: 'shared-x-image',
    name: 'SharedXImage',
    description: 'X (Twitter)-style image viewer with vertical dismiss gesture',
    category: 'Shared Element',
    requiresSharedTag: true,
    route: '/shared-x-image-example',
  },
];

export const TransitionsDemoScreen: React.FC = () => {
  const router = useRouter();

  const renderItem = ({ item }: { item: TransitionItem }) => {
    const getCategoryColor = () => {
      switch (item.category) {
        case 'Basic':
          return '#4CAF50';
        case 'Interactive':
          return '#2196F3';
        case 'Shared Element':
          return '#FF9800';
        default:
          return '#757575';
      }
    };

    return (
      <Pressable
        style={({ pressed }) => [
          styles.transitionCard,
          pressed && styles.transitionCardPressed,
        ]}
        onPress={() => {
          if (item.route) {
            router.push(item.route as any);
          }
        }}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.transitionName}>{item.name}</Text>
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: getCategoryColor() },
            ]}
          >
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>

        <Text style={styles.transitionDescription}>{item.description}</Text>

        {item.requiresSharedTag && (
          <View style={styles.requirementBadge}>
            <Text style={styles.requirementText}>
              Requires shared bound tag
            </Text>
          </View>
        )}

        <View style={styles.cardFooter}>
          <Text style={styles.tapHint}>Tap to view demo →</Text>
        </View>
      </Pressable>
    );
  };

  const renderSectionHeader = (category: string) => {
    const items = TRANSITIONS.filter((t) => t.category === category);
    if (items.length === 0) return null;

    return (
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{category} Transitions</Text>
        <Text style={styles.sectionCount}>{items.length}</Text>
      </View>
    );
  };

  const categories = ['Basic', 'Interactive', 'Shared Element'] as const;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Screen Transitions</Text>
        <Text style={styles.subtitle}>
          react-native-screen-transitions v3.7.1
        </Text>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item: category }) => (
          <View>
            {renderSectionHeader(category)}
            {TRANSITIONS.filter((t) => t.category === category).map(
              (transition) => (
                <View key={transition.id}>
                  {renderItem({ item: transition })}
                </View>
              ),
            )}
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={true}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Total: {TRANSITIONS.length} transitions available
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    marginBottom: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#757575',
  },
  listContent: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
  },
  sectionCount: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '600',
  },
  transitionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  transitionCardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  transitionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    flex: 1,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  transitionDescription: {
    fontSize: 14,
    color: '#616161',
    lineHeight: 20,
    marginBottom: 8,
  },
  requirementBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 4,
    marginBottom: 8,
  },
  requirementText: {
    fontSize: 12,
    color: '#E65100',
    fontWeight: '600',
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
    paddingTop: 8,
    marginTop: 4,
  },
  tapHint: {
    fontSize: 12,
    color: '#2196F3',
    fontWeight: '600',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '600',
  },
});
