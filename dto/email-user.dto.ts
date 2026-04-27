import * as v from 'valibot';

export const EmailInputSchema = v.pipe(
  v.string(),
  v.minLength(1),
  v.email(),
  v.transform((val) => val.toLowerCase().trim()),
);

export type EmailInputDto = v.InferOutput<typeof EmailInputSchema>;
