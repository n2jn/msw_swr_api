import { rest } from 'msw';
import { api } from '@/config';
import { UseCasesAliases, UseCasesConfig } from '@/src/api';
import { generateMockPost, generatePaginatedResponse } from '../data/generators';

// In-memory store
let posts = Array.from({ length: 25 }, () => generateMockPost());

export const handlers = [
  // GET /posts - List posts with pagination and filters
  rest.get(`${api.url}${UseCasesConfig[UseCasesAliases.GET_POSTS].endpoint}`, (req, res, ctx) => {
    const page = Number(req.url.searchParams.get('page')) || 1;
    const limit = Number(req.url.searchParams.get('limit')) || 10;
    const authorId = req.url.searchParams.get('authorId');
    const tag = req.url.searchParams.get('tag');
    const sortBy = req.url.searchParams.get('sortBy') || 'createdAt';
    const order = req.url.searchParams.get('order') || 'desc';

    let filteredPosts = [...posts];

    // Apply filters
    if (authorId) {
      filteredPosts = filteredPosts.filter((post) => post.author.id === authorId);
    }
    if (tag) {
      filteredPosts = filteredPosts.filter((post) => post.tags.includes(tag));
    }

    // Apply sorting
    filteredPosts.sort((a, b) => {
      const aVal =
        sortBy === 'createdAt' ? new Date(a.createdAt).getTime() : a.likesCount;
      const bVal =
        sortBy === 'createdAt' ? new Date(b.createdAt).getTime() : b.likesCount;
      return order === 'desc' ? bVal - aVal : aVal - bVal;
    });

    const response = generatePaginatedResponse(filteredPosts, page, limit);

    return res(ctx.status(200), ctx.json(response));
  }),

  // GET /posts/{postId} - Get single post
  rest.get(`${api.url}/posts/:postId`, (req, res, ctx) => {
    const { postId } = req.params;
    const post = posts.find((p) => p.id === postId);

    if (!post) {
      return res(
        ctx.status(404),
        ctx.json({ message: 'Post not found', error: 'NOT_FOUND' }),
      );
    }

    return res(ctx.status(200), ctx.json(post));
  }),

  // POST /posts - Create new post
  rest.post(
    `${api.url}${UseCasesConfig[UseCasesAliases.CREATE_POST].endpoint}`,
    async (req, res, ctx) => {
      const body = await req.json();

      // Validation error simulation
      if (!body.content || body.content.length === 0) {
        return res(
          ctx.status(400),
          ctx.json({
            message: 'Content is required',
            error: 'VALIDATION_ERROR',
          }),
        );
      }

      const newPost = generateMockPost({
        content: body.content,
        imageUrls: body.imageUrls || [],
        tags: body.tags || [],
      });

      posts.unshift(newPost);

      return res(ctx.status(201), ctx.json(newPost));
    },
  ),

  // PUT /posts/{postId} - Update post
  rest.put(`${api.url}/posts/:postId`, async (req, res, ctx) => {
    const { postId } = req.params;
    const body = await req.json();
    const postIndex = posts.findIndex((p) => p.id === postId);

    if (postIndex === -1) {
      return res(
        ctx.status(404),
        ctx.json({ message: 'Post not found', error: 'NOT_FOUND' }),
      );
    }

    posts[postIndex] = {
      ...posts[postIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return res(ctx.status(200), ctx.json(posts[postIndex]));
  }),

  // DELETE /posts/{postId} - Delete post
  rest.delete(`${api.url}/posts/:postId`, (req, res, ctx) => {
    const { postId } = req.params;
    const postIndex = posts.findIndex((p) => p.id === postId);

    if (postIndex === -1) {
      return res(
        ctx.status(404),
        ctx.json({ message: 'Post not found', error: 'NOT_FOUND' }),
      );
    }

    posts.splice(postIndex, 1);

    return res(
      ctx.status(200),
      ctx.json({ success: true, message: 'Post deleted successfully' }),
    );
  }),
];
