import { rest } from 'msw';
import { api } from '@/config';
import { UseCasesAliases, UseCasesConfig } from '@/src/api';
import { generateMockUser } from '../data/generators';

// In-memory store for users
const usersStore: Record<string, any> = {};

// Helper to get or create a user
const getUser = (userId: string) => {
  if (!usersStore[userId]) {
    usersStore[userId] = {
      ...generateMockUser({ id: userId }),
      email: `user${userId}@example.com`,
      followersCount: Math.floor(Math.random() * 1000),
      followingCount: Math.floor(Math.random() * 500),
      postsCount: Math.floor(Math.random() * 100),
      createdAt: new Date(
        Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000
      ).toISOString(),
    };
  }
  return usersStore[userId];
};

export const handlers = [
  // GET /users/{userId} - Get user profile
  rest.get(`${api.url}/users/:userId`, (req, res, ctx) => {
    const { userId } = req.params;

    // Simulate random errors for testing
    if (userId === 'error-500') {
      return res(
        ctx.status(500),
        ctx.json({ message: 'Internal server error', error: 'SERVER_ERROR' })
      );
    }

    if (userId === 'non-existent') {
      return res(
        ctx.status(404),
        ctx.json({ message: 'User not found', error: 'NOT_FOUND' })
      );
    }

    const user = getUser(userId as string);

    return res(ctx.status(200), ctx.json(user));
  }),
];
