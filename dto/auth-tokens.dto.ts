import * as v from 'valibot';

export const AuthTokensOutputSchema = v.object({
  accessToken: v.pipe(v.string(), v.minLength(1)),
  accessTokenExpirationDate: v.number(),
  refreshToken: v.pipe(v.string(), v.minLength(1)),
});

export type AuthTokensOutputDto = v.InferOutput<typeof AuthTokensOutputSchema>;

export const RefreshTokenInputSchema = v.object({
  refreshToken: v.pipe(v.string(), v.minLength(1)),
});

export type RefreshTokenInputDto = v.InferOutput<typeof RefreshTokenInputSchema>;

export const SignOutInputSchema = v.object({
  refreshToken: v.pipe(v.string(), v.minLength(1)),
});

export type SignOutInputDto = v.InferOutput<typeof SignOutInputSchema>;
