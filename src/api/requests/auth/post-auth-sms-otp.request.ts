// post-auth-sign-in.request.ts

import { SmsOtpCodeInputDto, SmsOtpCodeOutputDto, SmsOtpInputDto } from '@/dto/auth/sms-otp.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Request SMS OTP code for authentication
   *
   * Sends a 6-digit OTP code to the user's phone number via SMS.
   * The code is valid for 5 minutes.
   *
   * @endpoint POST /auth/otp/sms
   *
   * @param {SmsOtpInputDto} {@link SmsOtpInputDto} body
   *
   * @return {any} Success response (OTP sent)
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.POST_AUTH_SMS_OTP
   * });
   *
   * await trigger({
   *   body: {
   *     phoneNumber: '+33612345678'
   *   }
   * });
   * ```
   *
   */
  POST_AUTH_SMS_OTP: 'POST_AUTH_SMS_OTP',

  /**
   * Verify SMS OTP code and authenticate user
   *
   * Validates the 6-digit OTP code sent via SMS and returns authentication tokens
   * if the code is correct and not expired.
   *
   * @endpoint POST /auth/otp/sms/code
   *
   * @param {SmsOtpCodeOutputDto} {@link SmsOtpCodeInputDto} body
   *
   * @return {SmsOtpCodeOutputDto} {@link SmsOtpCodeOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.POST_AUTH_SMS_OTP_CODE
   * });
   *
   * await trigger({
   *   body: {
   *     phoneNumber: '+33612345678',
   *     code: '123456'
   *   }
   * });
   *
   * ```
   *
   */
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
