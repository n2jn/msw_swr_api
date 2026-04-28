import { rest } from 'msw';
import { api } from '@/config';
import { UseCasesAliases, UseCasesConfig } from '@/src/api';
import { generateMockReaction, generatePaginatedResponse, generateMockUser } from '../data/generators';

// In-memory store - map postId to array of reactions
const reactionsStore: Record<string, any[]> = {};

// Helper to get reactions for a post
const getPostReactions = (postId: string) => {
  if (!reactionsStore[postId]) {
    // Initialize with 15 mock reactions for this post
    reactionsStore[postId] = Array.from({ length: 15 }, () =>
      generateMockReaction(postId)
    );
  }
  return reactionsStore[postId];
};

export const handlers = [
  // GET /posts/{postId}/reactions - List reactions with pagination
  rest.get(`${api.url}/posts/:postId/reactions`, (req, res, ctx) => {
    const { postId } = req.params;
    const page = Number(req.url.searchParams.get('page')) || 1;
    const limit = Number(req.url.searchParams.get('limit')) || 10;
    const reactionType = req.url.searchParams.get('reactionType');

    let reactions = getPostReactions(postId as string);

    // Filter by reaction type if specified
    if (reactionType) {
      reactions = reactions.filter((r) => r.reactionType === reactionType);
    }

    const response = generatePaginatedResponse(reactions, page, limit);

    return res(ctx.status(200), ctx.json(response));
  }),

  // POST /posts/{postId}/reactions - Add new reaction
  rest.post(`${api.url}/posts/:postId/reactions`, async (req, res, ctx) => {
    const { postId } = req.params;
    const body = await req.json();

    const reactions = getPostReactions(postId as string);

    // Simulate checking for duplicate - user can only react once with same type
    // In a real app, you'd check by userId
    const currentUser = generateMockUser({ id: 'current-user-id' });
    const existingReaction = reactions.find(
      (r) => r.user.id === currentUser.id && r.reactionType === (body.reactionType || 'like')
    );

    if (existingReaction) {
      return res(
        ctx.status(409),
        ctx.json({
          message: 'You have already reacted with this reaction type',
          error: 'DUPLICATE_REACTION',
        })
      );
    }

    const newReaction = generateMockReaction(postId as string, {
      reactionType: body.reactionType || 'like',
      user: currentUser,
    });

    reactions.unshift(newReaction);

    return res(ctx.status(201), ctx.json(newReaction));
  }),

  // DELETE /posts/{postId}/reactions/{reactionId} - Remove reaction
  rest.delete(
    `${api.url}/posts/:postId/reactions/:reactionId`,
    (req, res, ctx) => {
      const { postId, reactionId } = req.params;
      const reactions = getPostReactions(postId as string);
      const reactionIndex = reactions.findIndex((r) => r.id === reactionId);

      if (reactionIndex === -1) {
        return res(
          ctx.status(404),
          ctx.json({ message: 'Reaction not found', error: 'NOT_FOUND' })
        );
      }

      reactions.splice(reactionIndex, 1);

      return res(
        ctx.status(200),
        ctx.json({ success: true, message: 'Reaction removed successfully' })
      );
    }
  ),
];
