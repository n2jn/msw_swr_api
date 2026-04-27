import * as v from 'valibot';
import { EmailInputSchema } from '../email-user.dto';

const PasswordDto = v.pipe(
  v.string(),
  v.minLength(8, 'Password must be at least 8 characters'),
  v.maxLength(128, 'Password must be at most 128 characters'),
  v.regex(/[A-Z]/, 'Password must contain at least one uppercase letter'),
  v.regex(/[0-9]/, 'Password must contain at least one number'),
);

// Register
export const PasswordRegisterInputSchema = v.object({
  email: EmailInputSchema,
  password: PasswordDto,
  username: v.pipe(v.string(), v.minLength(3), v.maxLength(30)),
});

export type PasswordRegisterInputDto = v.InferOutput<typeof PasswordRegisterInputSchema>;

// Sign in → returns AuthTokensDto
export const PasswordSignInInputSchema = v.object({
  email: EmailInputSchema,
  password: v.pipe(v.string(), v.minLength(1)),
});

export type PasswordSignInInputDto = v.InferOutput<typeof PasswordSignInInputSchema>;

// Forgot password — sends reset email
export const ForgotPasswordInputSchema = v.object({
  email: EmailInputSchema,
});

export type ForgotPasswordInputDto = v.InferOutput<typeof ForgotPasswordInputSchema>;

// Reset password — token comes from email link
export const ResetPasswordInputSchema = v.object({
  token: v.pipe(v.string(), v.minLength(1)),
  newPassword: PasswordDto,
});

export type ResetPasswordInputDto = v.InferOutput<typeof ResetPasswordInputSchema>;

// Change password (authenticated)
export const ChangePasswordInputSchema = v.object({
  currentPassword: v.pipe(v.string(), v.minLength(1)),
  newPassword: PasswordDto,
});

export type ChangePasswordInputDto = v.InferOutput<typeof ChangePasswordInputSchema>;
