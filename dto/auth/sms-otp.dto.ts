import * as v from 'valibot';
import { AuthTokensOutputDto } from '../auth-tokens.dto';

// Step 1: request OTP via SMS
export const SmsOtpRequestInputDto = v.object({
  // E.164 format: +33612345678
  phoneNumber: v.pipe(
    v.string(),
    v.regex(/^\+[1-9]\d{7,14}$/, 'Phone number must be in E.164 format (e.g. +33612345678)'),
  ),
});

export type SmsOtpInputDto = v.InferOutput<typeof SmsOtpRequestInputDto>;

// Step 2: submit OTP code → returns AuthTokensDto
export const SmsOtpCodeInputSchema = v.object({
  phoneNumber: v.pipe(
    v.string(),
    v.regex(/^\+[1-9]\d{7,14}$/, 'Phone number must be in E.164 format'),
  ),
  code: v.pipe(v.string(), v.length(6), v.digits()),
});

export type SmsOtpCodeInputDto = v.InferOutput<typeof SmsOtpCodeInputSchema>;

export type SmsOtpCodeOutputDto = AuthTokensOutputDto
