import * as GetUserProfile from './get-user-profile.request';

export const RequestsAliases = {
  ...GetUserProfile.RequestsAliases,
} as const;

export const RequestsConfig = {
  ...GetUserProfile.RequestsConfig,
} as const;

export type RequestType = GetUserProfile.RequestType;
