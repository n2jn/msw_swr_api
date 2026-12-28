import React, { useCallback } from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import type { KeyDefinition } from './types';

interface KeyboardKeyProps {
  keyDef: KeyDefinition;
  onPress: (keyDef: KeyDefinition) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const KeyboardKey: React.FC<KeyboardKeyProps> = ({ keyDef, onPress }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.92, {
      damping: 15,
      stiffness: 400,
    });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 400,
    });
  }, [scale]);

  const handlePress = useCallback(() => {
    onPress(keyDef);
  }, [onPress, keyDef]);

  const getKeyStyle = () => {
    switch (keyDef.type) {
      case 'operator':
        return styles.operatorKey;
      case 'confirm':
        return styles.confirmKey;
      case 'action':
        return styles.actionKey;
      default:
        return styles.numberKey;
    }
  };

  const getTextStyle = () => {
    switch (keyDef.type) {
      case 'confirm':
        return styles.confirmText;
      default:
        return styles.keyText;
    }
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[styles.key, getKeyStyle(), animatedStyle]}
    >
      <Text style={getTextStyle()}>{keyDef.display || keyDef.value}</Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  key: {
    flex: 1,
    aspectRatio: 1,
    margin: 6,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  numberKey: {
    backgroundColor: '#FFFFFF',
  },
  operatorKey: {
    backgroundColor: '#FFE5CC',
  },
  actionKey: {
    backgroundColor: '#E8E8E8',
  },
  confirmKey: {
    backgroundColor: '#4CAF50',
  },
  keyText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
  },
  confirmText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
