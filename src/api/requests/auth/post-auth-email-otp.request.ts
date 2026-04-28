// post-auth-sign-in.request.ts

import { EmailOtpCodeInputDto, EmailOtpCodeOutputDto, EmailOtpInputDto } from '@/dto/auth/email-otp.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Request Email OTP code for authentication
   *
   * Sends a 6-digit OTP code to the user's email address.
   * The code is valid for 5 minutes.
   *
   * @endpoint POST /auth/otp/email
   *
   * @param {EmailOtpInputDto} {@link EmailOtpInputDto} body
   *
   * @return {any} Success response (OTP sent)
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.POST_AUTH_EMAIL_OTP
   * });
   *
   * await trigger({
   *   body: {
   *     email: 'user@example.com'
   *   }
   * });
   * ```
   *
   */
  POST_AUTH_EMAIL_OTP: 'POST_AUTH_EMAIL_OTP',

  /**
   * Verify Email OTP code and authenticate user
   *
   * Validates the 6-digit OTP code sent via email and returns authentication tokens
   * if the code is correct and not expired.
   *
   * @endpoint POST /auth/otp/email/code
   *
   * @param {EmailOtpCodeInputDto} {@link EmailOtpCodeInputDto} body
   *
   * @return {EmailOtpCodeOutputDto} {@link EmailOtpCodeOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.POST_AUTH_EMAIL_OTP_CODE
   * });
   *
   * await trigger({
   *   body: {
   *     email: 'user@example.com',
   *     code: '123456'
   *   }
   * });
   * ```
   *
   */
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
