import * as v from 'valibot';

// Step 1: register a device key after initial login (authenticated endpoint)
export const BiometricRegisterInputSchema = v.object({
  // Base64-encoded public key from the device's secure enclave
  publicKey: v.pipe(v.string(), v.minLength(1)),
  deviceId: v.pipe(v.string(), v.minLength(1)),
  deviceName: v.optional(v.pipe(v.string(), v.maxLength(100))),
});

export type BiometricRegisterInputDto = v.InferOutput<typeof BiometricRegisterInputSchema>;

// Step 2: sign in with biometric → returns AuthTokensDto
// challenge is a server-issued nonce, signature is the device's signed response
export const BiometricSignInInputSchema = v.object({
  deviceId: v.pipe(v.string(), v.minLength(1)),
  challenge: v.pipe(v.string(), v.minLength(1)),
  signature: v.pipe(v.string(), v.minLength(1)),
});

export type BiometricSignInInputDto = v.InferOutput<typeof BiometricSignInInputSchema>;

// Step 3: request a challenge nonce before signing
export const BiometricChallengeInputSchema = v.object({
  deviceId: v.pipe(v.string(), v.minLength(1)),
});

export type BiometricChallengeInputDto = v.InferOutput<typeof BiometricChallengeInputSchema>;

export const BiometricChallengeOutputSchema = v.object({
  challenge: v.pipe(v.string(), v.minLength(1)),
  expiresAt: v.number(),
});

export type BiometricChallengeOutputDto = v.InferOutput<typeof BiometricChallengeOutputSchema>;
