import { rest } from 'msw';
import { api } from '@/config';
import { UseCasesAliases, UseCasesConfig } from '@/src/api';
import { generateMockComment, generatePaginatedResponse } from '../data/generators';

// In-memory store - map postId to array of comments
const commentsStore: Record<string, any[]> = {};

// Helper to get comments for a post
const getPostComments = (postId: string) => {
  if (!commentsStore[postId]) {
    // Initialize with 10 mock comments for this post
    commentsStore[postId] = Array.from({ length: 10 }, () =>
      generateMockComment(postId)
    );
  }
  return commentsStore[postId];
};

export const handlers = [
  // GET /posts/{postId}/comments - List comments with pagination
  rest.get(`${api.url}/posts/:postId/comments`, (req, res, ctx) => {
    const { postId } = req.params;
    const page = Number(req.url.searchParams.get('page')) || 1;
    const limit = Number(req.url.searchParams.get('limit')) || 10;
    const parentCommentId = req.url.searchParams.get('parentCommentId');

    let comments = getPostComments(postId as string);

    // Filter by parent comment ID if specified
    if (parentCommentId !== null) {
      comments = comments.filter((c) => c.parentCommentId === parentCommentId);
    }

    const response = generatePaginatedResponse(comments, page, limit);

    return res(ctx.status(200), ctx.json(response));
  }),

  // POST /posts/{postId}/comments - Create new comment
  rest.post(`${api.url}/posts/:postId/comments`, async (req, res, ctx) => {
    const { postId } = req.params;
    const body = await req.json();

    // Validation error simulation
    if (!body.content || body.content.length === 0) {
      return res(
        ctx.status(400),
        ctx.json({
          message: 'Content is required',
          error: 'VALIDATION_ERROR',
        })
      );
    }

    if (body.content.length > 500) {
      return res(
        ctx.status(400),
        ctx.json({
          message: 'Content must be 500 characters or less',
          error: 'VALIDATION_ERROR',
        })
      );
    }

    const newComment = generateMockComment(postId as string, {
      content: body.content,
      parentCommentId: body.parentCommentId || null,
    });

    const comments = getPostComments(postId as string);
    comments.unshift(newComment);

    return res(ctx.status(201), ctx.json(newComment));
  }),

  // DELETE /posts/{postId}/comments/{commentId} - Delete comment
  rest.delete(
    `${api.url}/posts/:postId/comments/:commentId`,
    (req, res, ctx) => {
      const { postId, commentId } = req.params;
      const comments = getPostComments(postId as string);
      const commentIndex = comments.findIndex((c) => c.id === commentId);

      if (commentIndex === -1) {
        return res(
          ctx.status(404),
          ctx.json({ message: 'Comment not found', error: 'NOT_FOUND' })
        );
      }

      comments.splice(commentIndex, 1);

      return res(
        ctx.status(200),
        ctx.json({ success: true, message: 'Comment deleted successfully' })
      );
    }
  ),
];
