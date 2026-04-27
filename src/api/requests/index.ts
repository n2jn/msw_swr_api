import * as Auth from './auth';

export const UseCasesAliases = {
  ...Auth.RequestsAliases,
} as const;

export const UseCasesConfig = {
  ...Auth.RequestsConfig,
} as const;

export type UseCasesType = Auth.RequestType

export * from './use-cases.type';
