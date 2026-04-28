import * as v from 'valibot';

// Base user schema (reused across entities)
export const UserBaseSchema = v.object({
  id: v.string(),
  username: v.pipe(v.string(), v.minLength(3), v.maxLength(30)),
  displayName: v.pipe(v.string(), v.minLength(1), v.maxLength(100)),
  avatarUrl: v.optional(v.pipe(v.string(), v.url())),
  bio: v.optional(v.pipe(v.string(), v.maxLength(500))),
  isVerified: v.boolean(),
});

export type UserBaseDto = v.InferOutput<typeof UserBaseSchema>;

// Full user profile (GET /users/{userId})
export const UserProfileOutputSchema = v.object({
  ...UserBaseSchema.entries,
  email: v.optional(v.pipe(v.string(), v.email())),
  followersCount: v.number(),
  followingCount: v.number(),
  postsCount: v.number(),
  createdAt: v.string(),
});

export type UserProfileOutputDto = v.InferOutput<typeof UserProfileOutputSchema>;
