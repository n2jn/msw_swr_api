import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface QuickTagChipProps {
  value: number;
  onPress: (value: number) => void;
  index: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const QuickTagChip: React.FC<QuickTagChipProps> = ({
  value,
  onPress,
  index,
}) => {
  const handlePress = useCallback(() => {
    onPress(value);
  }, [onPress, value]);

  const isPositive = value >= 0;
  const displayValue = value >= 0 ? `+${value}` : value.toString();

  return (
    <AnimatedPressable
      entering={FadeInDown.delay(index * 50).springify()}
      onPress={handlePress}
      style={[
        styles.chip,
        isPositive ? styles.positiveChip : styles.negativeChip,
      ]}
    >
      <Text
        style={[
          styles.chipText,
          isPositive ? styles.positiveText : styles.negativeText,
        ]}
      >
        {displayValue}
      </Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1.5,
  },
  positiveChip: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  negativeChip: {
    backgroundColor: '#FFEBEE',
    borderColor: '#F44336',
  },
  chipText: {
    fontSize: 16,
    fontWeight: '600',
  },
  positiveText: {
    color: '#2E7D32',
  },
  negativeText: {
    color: '#C62828',
  },
});
