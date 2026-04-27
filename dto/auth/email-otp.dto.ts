import * as v from 'valibot';
import { AuthTokensOutputDto } from '../auth-tokens.dto';
import { EmailInputSchema } from '../email-user.dto';
// Step 1: request OTP
export const EmailOtpInputSchema = v.object({
  email: EmailInputSchema,
});

export type EmailOtpInputDto = v.InferOutput<typeof EmailOtpInputSchema>;

// Step 2: submit OTP code → returns AuthTokensDto
export const EmailOtpSubmitCodeInputSchema = v.object({
  email: EmailInputSchema,
  code: v.pipe(v.string(), v.length(6), v.digits()),
});

export type EmailOtpCodeInputDto = v.InferOutput<typeof EmailOtpSubmitCodeInputSchema>;

export type EmailOtpCodeOutputDto = AuthTokensOutputDto
