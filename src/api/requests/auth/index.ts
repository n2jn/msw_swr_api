// auth-requests.index.ts

import * as PostAuthEmailOtp from './post-auth-email-otp.request';
import * as PostAuthSmsOtp from './post-auth-sms-otp.request';

export const RequestsAliases = {
  ...PostAuthEmailOtp.RequestsAliases,
  ...PostAuthSmsOtp.RequestsAliases,
} as const;

export const RequestsConfig = {
  ...PostAuthEmailOtp.RequestsConfig,
  ...PostAuthSmsOtp.RequestsConfig,
} as const;

// Combine and export request types
export type RequestType = PostAuthEmailOtp.RequestType &
  PostAuthSmsOtp.RequestType;
