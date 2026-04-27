// post-auth-sign-in.request.ts

import { SmsOtpCodeInputDto, SmsOtpCodeOutputDto, SmsOtpInputDto } from '@/dto/auth/sms-otp.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  POST_AUTH_SMS_OTP: 'POST_AUTH_SMS_OTP',
  POST_AUTH_SMS_OTP_CODE: 'POST_AUTH_SMS_OTP_CODE',
} as const;

export const RequestsConfig = {
  [RequestsAliases.POST_AUTH_SMS_OTP]: {
    endpoint: '/auth/otp/sms',
    method: 'POST',
  },
  [RequestsAliases.POST_AUTH_SMS_OTP_CODE]: {
    endpoint: '/auth/otp/sms/code',
    method: 'POST',
  },
} as const;

export type RequestType = {
  [RequestsAliases.POST_AUTH_SMS_OTP]: RequestWithUseCaseConfig<
    typeof RequestsAliases.POST_AUTH_SMS_OTP,
    any, // Replace 'any' with the appropriate output type if available
    SmsOtpInputDto
  >;
  [RequestsAliases.POST_AUTH_SMS_OTP_CODE]: RequestWithUseCaseConfig<
  typeof RequestsAliases.POST_AUTH_SMS_OTP_CODE,
  SmsOtpCodeOutputDto,
  SmsOtpCodeInputDto
>;
};
