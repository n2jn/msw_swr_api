import { useState, useCallback, useEffect } from 'react';
import type { Token } from './types';

interface UseExpressionEngineResult {
  tokens: Token[];
  total: number;
  expression: string;
  appendNumber: (num: string) => void;
  appendOperator: (op: string) => void;
  appendDecimal: () => void;
  backspace: () => void;
  clear: () => void;
  appendQuickTag: (value: number) => void;
}

const isOperator = (token: string): boolean => {
  return token === '+' || token === '-';
};

const isNumber = (token: string): boolean => {
  return !isOperator(token) && token.length > 0;
};

const evaluateExpression = (tokens: Token[]): number => {
  if (tokens.length === 0) return 0;

  // Remove trailing operator if exists
  const validTokens = [...tokens];
  if (validTokens.length > 0 && isOperator(validTokens[validTokens.length - 1])) {
    validTokens.pop();
  }

  if (validTokens.length === 0) return 0;

  let result = 0;
  let currentOperator = '+';

  for (const token of validTokens) {
    if (isOperator(token)) {
      currentOperator = token;
    } else {
      const num = parseFloat(token);
      if (!isNaN(num)) {
        if (currentOperator === '+') {
          result += num;
        } else if (currentOperator === '-') {
          result -= num;
        }
      }
    }
  }

  return result;
};

const tokensToExpression = (tokens: Token[]): string => {
  return tokens.join(' ');
};

export const useExpressionEngine = (
  initialValue?: number,
  onChange?: (total: number) => void
): UseExpressionEngineResult => {
  const [tokens, setTokens] = useState<Token[]>(() => {
    if (initialValue !== undefined && initialValue !== 0) {
      return [initialValue.toString()];
    }
    return [];
  });

  const total = evaluateExpression(tokens);
  const expression = tokensToExpression(tokens);

  useEffect(() => {
    onChange?.(total);
  }, [total, onChange]);

  const appendNumber = useCallback((num: string) => {
    setTokens((prev) => {
      if (prev.length === 0) {
        return [num];
      }

      const lastToken = prev[prev.length - 1];

      if (isOperator(lastToken)) {
        // Start new number token
        return [...prev, num];
      } else {
        // Append to existing number token
        const newLastToken = lastToken + num;
        return [...prev.slice(0, -1), newLastToken];
      }
    });
  }, []);

  const appendOperator = useCallback((op: string) => {
    setTokens((prev) => {
      if (prev.length === 0) {
        // Can't start with operator (except handled by quick tags)
        return prev;
      }

      const lastToken = prev[prev.length - 1];

      if (isOperator(lastToken)) {
        // Replace the last operator
        return [...prev.slice(0, -1), op];
      } else {
        // Add operator after number
        return [...prev, op];
      }
    });
  }, []);

  const appendDecimal = useCallback(() => {
    setTokens((prev) => {
      if (prev.length === 0) {
        return ['0.'];
      }

      const lastToken = prev[prev.length - 1];

      if (isOperator(lastToken)) {
        // Start new decimal number
        return [...prev, '0.'];
      } else {
        // Add decimal to existing number if it doesn't have one
        if (!lastToken.includes('.')) {
          const newLastToken = lastToken + '.';
          return [...prev.slice(0, -1), newLastToken];
        }
        return prev;
      }
    });
  }, []);

  const backspace = useCallback(() => {
    setTokens((prev) => {
      if (prev.length === 0) return prev;

      const lastToken = prev[prev.length - 1];

      if (lastToken.length === 1) {
        // Remove the entire token
        return prev.slice(0, -1);
      } else {
        // Remove last character from token
        const newLastToken = lastToken.slice(0, -1);
        return [...prev.slice(0, -1), newLastToken];
      }
    });
  }, []);

  const clear = useCallback(() => {
    setTokens([]);
  }, []);

  const appendQuickTag = useCallback((value: number) => {
    setTokens((prev) => {
      const absValue = Math.abs(value);
      const operator = value >= 0 ? '+' : '-';

      if (prev.length === 0) {
        // Expression is empty
        if (value >= 0) {
          return [absValue.toString()];
        } else {
          return ['0', operator, absValue.toString()];
        }
      }

      const lastToken = prev[prev.length - 1];

      if (isOperator(lastToken)) {
        // Last token is operator, just add the number
        return [...prev, absValue.toString()];
      } else {
        // Last token is number, add operator + number
        return [...prev, operator, absValue.toString()];
      }
    });
  }, []);

  return {
    tokens,
    total,
    expression,
    appendNumber,
    appendOperator,
    appendDecimal,
    backspace,
    clear,
    appendQuickTag,
  };
};
