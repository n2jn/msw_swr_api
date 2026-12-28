import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { PriceCalculatorInput } from './index';

/**
 * Example usage of the PriceCalculatorInput component
 *
 * This demonstrates how to integrate the calculator into your app
 */
export const PriceCalculatorExample: React.FC = () => {
  const [lastConfirmedTotal, setLastConfirmedTotal] = useState<number | null>(null);
  const [lastExpression, setLastExpression] = useState<string>('');
  const [currentTotal, setCurrentTotal] = useState<number>(0);

  const handleConfirm = (total: number, expression: string) => {
    setLastConfirmedTotal(total);
    setLastExpression(expression);

    // You could also show a native alert
    Alert.alert(
      'Calculation Confirmed',
      `Expression: ${expression}\nTotal: ${total.toFixed(2)} $`,
      [{ text: 'OK' }]
    );

    // Here you might save to state, send to API, etc.
    console.log('Confirmed:', { total, expression });
  };

  const handleChange = (total: number) => {
    setCurrentTotal(total);
    console.log('Current total:', total);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Price Calculator Demo</Text>
        <Text style={styles.subtitle}>Tap the input below to open the keyboard</Text>

        {lastConfirmedTotal !== null && (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Last Confirmed:</Text>
            <Text style={styles.resultExpression}>{lastExpression}</Text>
            <Text style={styles.resultTotal}>
              {lastConfirmedTotal.toFixed(2)} $
            </Text>
          </View>
        )}

        <View style={styles.liveCard}>
          <Text style={styles.liveLabel}>Current Total:</Text>
          <Text style={styles.liveTotal}>
            {currentTotal.toFixed(2)} $
          </Text>
        </View>

        <Text style={styles.instructions}>
          • Tap the input to open the keyboard{'\n'}
          • Tap outside or press ✓ to close{'\n'}
          • Use quick tags for fast input{'\n'}
        </Text>
      </View>

      <View style={styles.inputWrapper}>
        <PriceCalculatorInput
          initialValue={0}
          currency="$"
          onConfirm={handleConfirm}
          onChange={handleChange}
          onFocus={() => console.log('Keyboard opened')}
          onBlur={() => console.log('Keyboard closed')}
        />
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
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 20,
  },
  resultCard: {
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
  resultLabel: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 8,
  },
  resultExpression: {
    fontSize: 16,
    color: '#424242',
    marginBottom: 4,
  },
  resultTotal: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  liveCard: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2196F3',
    marginBottom: 16,
  },
  liveLabel: {
    fontSize: 14,
    color: '#1976D2',
    marginBottom: 4,
  },
  liveTotal: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1565C0',
  },
  instructions: {
    fontSize: 13,
    color: '#9E9E9E',
    lineHeight: 20,
  },
  inputWrapper: {
    padding: 20,
    paddingTop: 0,
  },
});
