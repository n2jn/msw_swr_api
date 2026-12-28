# PriceCalculatorInput

A fully custom numeric keyboard component for React Native with expression evaluation and animations.

## Features

- **Custom Keyboard**: No native TextInput or system keyboard involved
- **Expression Engine**: Token-based evaluator for addition and subtraction
- **Animations**: Smooth spring animations using react-native-reanimated
- **Quick Action Tags**: Pre-configured value shortcuts
- **TypeScript**: Full type safety with strict mode

## Installation

This component requires the following peer dependencies:

```bash
npm install react-native-reanimated react-native-gesture-handler
```

## Usage

```tsx
import { PriceCalculatorInput } from './components/PriceCalculatorInput';

function MyComponent() {
  const handleConfirm = (total: number, expression: string) => {
    console.log('Total:', total);
    console.log('Expression:', expression);
  };

  const handleChange = (total: number) => {
    console.log('Current total:', total);
  };

  return (
    <PriceCalculatorInput
      initialValue={0}
      currency="$"
      onConfirm={handleConfirm}
      onChange={handleChange}
      quickTags={[5, 10, 20, 50, 100, -5, -10, -20, -50, -100]}
    />
  );
}
```

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `initialValue` | `number` | No | `0` | Initial value to display |
| `currency` | `string` | No | `'$'` | Currency symbol to display |
| `onConfirm` | `(total: number, expression: string) => void` | Yes | - | Called when user taps confirm (✓) button |
| `onChange` | `(total: number) => void` | No | - | Called whenever the total value changes |
| `quickTags` | `number[]` | No | `[5, 10, 20, 50, 100, -5, -10, -20, -50, -100]` | Quick action tag values |

## Behavior

### Expression Evaluation

- The component maintains an internal token array (e.g., `["50", "+", "100", "-", "8"]`)
- Evaluation happens left-to-right with only `+` and `-` operators
- Trailing operators are ignored during evaluation
- Initial display state is `0 $`

### Number Input

- Decimal support: One dot per number token maximum
- `00` button for quick double-zero entry
- Backspace deletes the last character; removes token if it becomes empty

### Operators

- Only `+` and `-` are supported
- Tapping an operator when the last token is already an operator replaces it
- Cannot start expression with an operator (handled by quick tags)

### Quick Tags

- Positive tags (green): Automatically add `+` operator if needed
- Negative tags (red): Automatically add `-` operator if needed
- Smart insertion based on current expression state

### Animations

- **Key Press**: Scale spring animation (0.92 → 1.0)
- **Result Display**: Scale pop (1.0 → 1.08 → 1.0) + fade on expression
- **Quick Tags**: Staggered slide-in with FadeInDown

## File Structure

```
components/PriceCalculatorInput/
├── index.tsx                  # Main component export
├── useExpressionEngine.ts     # Token logic and evaluator
├── KeyboardKey.tsx            # Animated key component
├── QuickTagChip.tsx           # Animated tag chip
├── Display.tsx                # Result and expression display
├── types.ts                   # TypeScript types
└── README.md                  # Documentation
```

## Technical Details

- **No eval()**: Uses manual token-based evaluation
- **TypeScript Strict**: Full type safety enabled
- **React Native 0.73+**: Compatible with latest RN versions
- **Reanimated 3+**: Uses modern Reanimated API
- **Cross-platform**: Works on both iOS and Android

## Example Calculations

| Input | Expression | Result |
|-------|------------|--------|
| `5`, `0`, `+`, `1`, `0`, `0` | `50 + 100` | `150.00 $` |
| Quick tag `+20` | `50 + 100 + 20` | `170.00 $` |
| `-`, `8` | `50 + 100 + 20 - 8` | `162.00 $` |
| Quick tag `-10` | `50 + 100 + 20 - 8 - 10` | `152.00 $` |

## Customization

### Custom Quick Tags

```tsx
<PriceCalculatorInput
  quickTags={[1, 5, 25, 50, -1, -5, -25, -50]}
  onConfirm={handleConfirm}
/>
```

### Custom Currency

```tsx
<PriceCalculatorInput
  currency="€"
  onConfirm={handleConfirm}
/>
```

### With Initial Value

```tsx
<PriceCalculatorInput
  initialValue={100}
  onConfirm={handleConfirm}
/>
```
