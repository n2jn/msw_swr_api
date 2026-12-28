import React, { useCallback, useEffect, useState } from 'react';
import { Keyboard, Pressable, ScrollView, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Display } from './Display';
import { KeyboardKey } from './KeyboardKey';
import { QuickTagChip } from './QuickTagChip';
import type { KeyDefinition, PriceCalculatorInputProps } from './types';
import { useExpressionEngine } from './useExpressionEngine';

const DEFAULT_QUICK_TAGS = [5, 10, 20, 50, 100, -5, -10, -20, -50, -100];
const KEYBOARD_HEIGHT = 500;

const KEYBOARD_LAYOUT: KeyDefinition[][] = [
  [
    { value: '7', type: 'number' },
    { value: '8', type: 'number' },
    { value: '9', type: 'number' },
    { value: '+', type: 'operator' },
  ],
  [
    { value: '4', type: 'number' },
    { value: '5', type: 'number' },
    { value: '6', type: 'number' },
    { value: '-', type: 'operator' },
  ],
  [
    { value: '1', type: 'number' },
    { value: '2', type: 'number' },
    { value: '3', type: 'number' },
    { value: 'backspace', type: 'action', display: '⌫' },
  ],
  [
    { value: '.', type: 'number' },
    { value: '0', type: 'number' },
    { value: '00', type: 'number' },
    { value: 'confirm', type: 'confirm', display: '✓' },
  ],
];

export const PriceCalculatorInput: React.FC<PriceCalculatorInputProps> = ({
  initialValue,
  currency = '$',
  onConfirm,
  onChange,
  quickTags = DEFAULT_QUICK_TAGS,
  onFocus,
  onBlur,
  autoFocus = false,
}) => {
  const [isFocused, setIsFocused] = useState(autoFocus);
  const keyboardHeight = useSharedValue(autoFocus ? KEYBOARD_HEIGHT : 0);

  const {
    tokens,
    total,
    expression,
    appendNumber,
    appendOperator,
    appendDecimal,
    backspace,
    appendQuickTag,
  } = useExpressionEngine(initialValue, onChange);

  useEffect(() => {
    if (autoFocus) {
      setIsFocused(true);
      keyboardHeight.value = withTiming(KEYBOARD_HEIGHT, {
        duration: 250,
        easing: Easing.out(Easing.cubic),
      });
      onFocus?.();
    }
  }, [autoFocus, onFocus]);

  const handleFocus = useCallback(() => {
    Keyboard.dismiss();
    setIsFocused(true);
    keyboardHeight.value = withTiming(KEYBOARD_HEIGHT, {
      duration: 250,
      easing: Easing.out(Easing.cubic),
    });
    onFocus?.();
  }, [onFocus, keyboardHeight]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    keyboardHeight.value = withTiming(0, {
      duration: 200,
      easing: Easing.in(Easing.cubic),
    });
    onBlur?.();
  }, [onBlur, keyboardHeight]);

  const handleKeyPress = useCallback(
    (keyDef: KeyDefinition) => {
      switch (keyDef.type) {
        case 'number':
          if (keyDef.value === '.') {
            appendDecimal();
          } else {
            appendNumber(keyDef.value);
          }
          break;
        case 'operator':
          appendOperator(keyDef.value);
          break;
        case 'action':
          if (keyDef.value === 'backspace') {
            backspace();
          }
          break;
        case 'confirm':
          onConfirm(total, expression);
          handleBlur();
          break;
      }
    },
    [appendNumber, appendOperator, appendDecimal, backspace, onConfirm, total, expression, handleBlur]
  );

  const handleQuickTagPress = useCallback(
    (value: number) => {
      appendQuickTag(value);
    },
    [appendQuickTag]
  );

  const containerAnimatedStyle = useAnimatedStyle(() => {
    return {
      marginBottom: keyboardHeight.value,
    };
  });

  const keyboardAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: keyboardHeight.value,
    };
  });

  return (
    <>
      <Animated.View style={containerAnimatedStyle}>
        <Pressable onPress={handleFocus} style={styles.inputContainer}>
          <Display total={total} expression={expression} currency={currency} />
        </Pressable>
      </Animated.View>

      {isFocused && (
        <TouchableWithoutFeedback onPress={handleBlur}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>
      )}

      <Animated.View style={[styles.keyboardContainer, keyboardAnimatedStyle]} pointerEvents={isFocused ? 'auto' : 'none'}>
        <View style={styles.keyboardContent}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.quickTagsContainer}
            contentContainerStyle={styles.quickTagsContent}
          >
            {quickTags.map((tag, index) => (
              <QuickTagChip
                key={`tag-${tag}-${index}`}
                value={tag}
                onPress={handleQuickTagPress}
                index={index}
              />
            ))}
          </ScrollView>

          <View style={styles.keyboard}>
            {KEYBOARD_LAYOUT.map((row, rowIndex) => (
              <View key={`row-${rowIndex}`} style={styles.keyboardRow}>
                {row.map((keyDef, keyIndex) => (
                  <KeyboardKey
                    key={`key-${rowIndex}-${keyIndex}`}
                    keyDef={keyDef}
                    onPress={handleKeyPress}
                  />
                ))}
              </View>
            ))}
          </View>
        </View>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    zIndex: 998,
  },
  keyboardContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    zIndex: 999,
    overflow: 'hidden',
  },
  keyboardContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  quickTagsContainer: {
    maxHeight: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  quickTagsContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  keyboard: {
    flex: 1,
    padding: 12,
    paddingBottom: 16,
    backgroundColor: '#F5F5F5',
  },
  keyboardRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
});
