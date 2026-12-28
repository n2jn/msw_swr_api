import { renderHook, act } from '@testing-library/react-native';
import { useExpressionEngine } from '../useExpressionEngine';

describe('useExpressionEngine', () => {
  describe('Initial state', () => {
    it('should initialize with empty tokens when no initialValue provided', () => {
      const { result } = renderHook(() => useExpressionEngine());

      expect(result.current.tokens).toEqual([]);
      expect(result.current.total).toBe(0);
      expect(result.current.expression).toBe('');
    });

    it('should initialize with initialValue when provided', () => {
      const { result } = renderHook(() => useExpressionEngine(50));

      expect(result.current.tokens).toEqual(['50']);
      expect(result.current.total).toBe(50);
      expect(result.current.expression).toBe('50');
    });

    it('should not initialize with 0 as token when initialValue is 0', () => {
      const { result } = renderHook(() => useExpressionEngine(0));

      expect(result.current.tokens).toEqual([]);
      expect(result.current.total).toBe(0);
    });
  });

  describe('appendNumber', () => {
    it('should append number to empty expression', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
      });

      expect(result.current.tokens).toEqual(['5']);
      expect(result.current.total).toBe(5);
    });

    it('should concatenate numbers when no operator between them', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendNumber('0');
      });

      expect(result.current.tokens).toEqual(['50']);
      expect(result.current.total).toBe(50);
    });

    it('should create new token after operator', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendOperator('+');
        result.current.appendNumber('1');
        result.current.appendNumber('0');
      });

      expect(result.current.tokens).toEqual(['5', '+', '10']);
      expect(result.current.total).toBe(15);
    });
  });

  describe('appendOperator', () => {
    it('should not add operator to empty expression', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendOperator('+');
      });

      expect(result.current.tokens).toEqual([]);
    });

    it('should add operator after number', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendOperator('+');
      });

      expect(result.current.tokens).toEqual(['5', '+']);
    });

    it('should replace operator when last token is operator', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendOperator('+');
        result.current.appendOperator('-');
      });

      expect(result.current.tokens).toEqual(['5', '-']);
    });
  });

  describe('appendDecimal', () => {
    it('should start with 0. when expression is empty', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendDecimal();
      });

      expect(result.current.tokens).toEqual(['0.']);
    });

    it('should append decimal to existing number', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendDecimal();
      });

      expect(result.current.tokens).toEqual(['5.']);
    });

    it('should not add second decimal to same number', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendDecimal();
        result.current.appendNumber('5');
        result.current.appendDecimal();
      });

      expect(result.current.tokens).toEqual(['5.5']);
    });

    it('should create new decimal number after operator', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendOperator('+');
        result.current.appendDecimal();
      });

      expect(result.current.tokens).toEqual(['5', '+', '0.']);
    });
  });

  describe('backspace', () => {
    it('should do nothing on empty expression', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.backspace();
      });

      expect(result.current.tokens).toEqual([]);
    });

    it('should remove last character from token', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendNumber('0');
        result.current.backspace();
      });

      expect(result.current.tokens).toEqual(['5']);
    });

    it('should remove entire token when only one character left', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.backspace();
      });

      expect(result.current.tokens).toEqual([]);
    });

    it('should remove operator token', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendOperator('+');
        result.current.backspace();
      });

      expect(result.current.tokens).toEqual(['5']);
    });
  });

  describe('clear', () => {
    it('should clear all tokens', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendOperator('+');
        result.current.appendNumber('1');
        result.current.appendNumber('0');
        result.current.clear();
      });

      expect(result.current.tokens).toEqual([]);
      expect(result.current.total).toBe(0);
    });
  });

  describe('appendQuickTag', () => {
    it('should add positive value to empty expression', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendQuickTag(5);
      });

      expect(result.current.tokens).toEqual(['5']);
      expect(result.current.total).toBe(5);
    });

    it('should add negative value to empty expression', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendQuickTag(-5);
      });

      expect(result.current.tokens).toEqual(['0', '-', '5']);
      expect(result.current.total).toBe(-5);
    });

    it('should add operator and number after existing number', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendNumber('0');
        result.current.appendQuickTag(10);
      });

      expect(result.current.tokens).toEqual(['50', '+', '10']);
      expect(result.current.total).toBe(60);
    });

    it('should add number after existing operator', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendNumber('0');
        result.current.appendOperator('+');
        result.current.appendQuickTag(10);
      });

      expect(result.current.tokens).toEqual(['50', '+', '10']);
      expect(result.current.total).toBe(60);
    });

    it('should handle negative quick tag after number', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendNumber('0');
        result.current.appendQuickTag(-10);
      });

      expect(result.current.tokens).toEqual(['50', '-', '10']);
      expect(result.current.total).toBe(40);
    });
  });

  describe('Expression evaluation', () => {
    it('should evaluate simple addition', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendNumber('0');
        result.current.appendOperator('+');
        result.current.appendNumber('1');
        result.current.appendNumber('0');
        result.current.appendNumber('0');
      });

      expect(result.current.total).toBe(150);
      expect(result.current.expression).toBe('50 + 100');
    });

    it('should evaluate simple subtraction', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('1');
        result.current.appendNumber('0');
        result.current.appendNumber('0');
        result.current.appendOperator('-');
        result.current.appendNumber('5');
        result.current.appendNumber('0');
      });

      expect(result.current.total).toBe(50);
      expect(result.current.expression).toBe('100 - 50');
    });

    it('should evaluate complex expression', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendNumber('0');
        result.current.appendOperator('+');
        result.current.appendNumber('1');
        result.current.appendNumber('0');
        result.current.appendNumber('0');
        result.current.appendOperator('+');
        result.current.appendNumber('2');
        result.current.appendNumber('0');
        result.current.appendOperator('-');
        result.current.appendNumber('8');
      });

      expect(result.current.total).toBe(162);
      expect(result.current.expression).toBe('50 + 100 + 20 - 8');
    });

    it('should ignore trailing operator in evaluation', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendNumber('0');
        result.current.appendOperator('+');
      });

      expect(result.current.total).toBe(50);
      expect(result.current.expression).toBe('50 +');
    });

    it('should handle decimal numbers', () => {
      const { result } = renderHook(() => useExpressionEngine());

      act(() => {
        result.current.appendNumber('5');
        result.current.appendDecimal();
        result.current.appendNumber('5');
        result.current.appendOperator('+');
        result.current.appendNumber('1');
        result.current.appendNumber('0');
        result.current.appendDecimal();
        result.current.appendNumber('2');
      });

      expect(result.current.total).toBe(15.7);
      expect(result.current.expression).toBe('5.5 + 10.2');
    });
  });

  describe('onChange callback', () => {
    it('should call onChange when total changes', () => {
      const onChange = jest.fn();
      const { result } = renderHook(() => useExpressionEngine(undefined, onChange));

      act(() => {
        result.current.appendNumber('5');
      });

      expect(onChange).toHaveBeenCalledWith(5);
    });

    it('should call onChange multiple times', () => {
      const onChange = jest.fn();
      const { result } = renderHook(() => useExpressionEngine(undefined, onChange));

      act(() => {
        result.current.appendNumber('5');
      });

      act(() => {
        result.current.appendNumber('0');
      });

      expect(onChange).toHaveBeenCalledTimes(3); // Initial + 2 updates
    });
  });
});
