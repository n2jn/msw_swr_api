// post-auth-sign-in.request.ts

import { EmailOtpCodeInputDto, EmailOtpCodeOutputDto, EmailOtpInputDto } from '@/dto/auth/email-otp.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  POST_AUTH_EMAIL_OTP: 'POST_AUTH_EMAIL_OTP',
  POST_AUTH_EMAIL_OTP_CODE: 'POST_AUTH_EMAIL_OTP_CODE',

} as const;

export const RequestsConfig = {
  [RequestsAliases.POST_AUTH_EMAIL_OTP]: {
    endpoint: '/auth/otp/email',
    method: 'POST',
  },
  [RequestsAliases.POST_AUTH_EMAIL_OTP_CODE]: {
    endpoint: '/auth/otp/email/code',
    method: 'POST',
  },
} as const;

export type RequestType = {
  [RequestsAliases.POST_AUTH_EMAIL_OTP]: RequestWithUseCaseConfig<
    typeof RequestsAliases.POST_AUTH_EMAIL_OTP,
    any, // Replace 'any' with the appropriate output type if available
    EmailOtpInputDto
  >;
  [RequestsAliases.POST_AUTH_EMAIL_OTP_CODE]: RequestWithUseCaseConfig<
    typeof RequestsAliases.POST_AUTH_EMAIL_OTP_CODE,
    EmailOtpCodeOutputDto,
    EmailOtpCodeInputDto
  >;
};
