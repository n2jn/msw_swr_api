import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
} from 'react-native-reanimated';

interface DisplayProps {
  total: number;
  expression: string;
  currency: string;
}

export const Display: React.FC<DisplayProps> = ({
  total,
  expression,
  currency,
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    // Animate when total changes
    scale.value = withSequence(
      withTiming(1.08, { duration: 100 }),
      withSpring(1, { damping: 12, stiffness: 300 })
    );

    opacity.value = withSequence(
      withTiming(0.6, { duration: 100 }),
      withTiming(1, { duration: 150 })
    );
  }, [total]);

  const animatedTotalStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const animatedExpressionStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  const formattedTotal = total.toFixed(2);
  const displayExpression = expression || '0';

  return (
    <View style={styles.container}>
      <Animated.View style={animatedTotalStyle}>
        <Text style={styles.total}>
          {formattedTotal} {currency}
        </Text>
      </Animated.View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.expressionScrollContent}
      >
        <Animated.Text style={[styles.expression, animatedExpressionStyle]}>
          {displayExpression}
        </Animated.Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FAFAFA',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  total: {
    fontSize: 48,
    fontWeight: '700',
    color: '#212121',
    textAlign: 'right',
    marginBottom: 8,
  },
  expressionScrollContent: {
    paddingRight: 16,
  },
  expression: {
    fontSize: 18,
    color: '#757575',
    textAlign: 'right',
    minHeight: 24,
  },
});
