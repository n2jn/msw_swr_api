export type Token = string;

export interface PriceCalculatorInputProps {
  initialValue?: number;
  currency?: string;
  onConfirm: (total: number, expression: string) => void;
  onChange?: (total: number) => void;
  quickTags?: number[];
  onFocus?: () => void;
  onBlur?: () => void;
  autoFocus?: boolean;
}

export type KeyType = 'number' | 'operator' | 'action' | 'confirm';

export interface KeyDefinition {
  value: string;
  type: KeyType;
  display?: string;
}
