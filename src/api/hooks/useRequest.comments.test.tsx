import { api } from '@/config';
import { renderHook, waitFor } from '@testing-library/react-native';
import { rest } from 'msw';
import { act } from 'react';
import { SWRConfig } from 'swr';
import { server } from '../../../mocks/server';
import { UseCasesAliases, UseCasesConfig } from '../requests';
import useRequest from './useRequest';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <SWRConfig value={{ dedupingInterval: 0, provider: () => new Map() }}>
    {children}
  </SWRConfig>
);

describe('Comments - useRequest hook', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  // Helper to create a post first
  const createTestPost = async () => {
    const createHook = renderHook(
      () => useRequest({ key: UseCasesAliases.CREATE_POST }),
      { wrapper }
    );

    act(() => {
      createHook.result.current.trigger({
        body: { content: 'Test post for comments' },
      });
    });

    await waitFor(() => {
      expect(createHook.result.current.data).toBeDefined();
      expect(createHook.result.current.data?.id).toBeDefined();
    });

    return createHook.result.current.data?.id!;
  };

  describe(`GET_COMMENTS: ${UseCasesConfig[UseCasesAliases.GET_COMMENTS].endpoint}`, () => {
    it('should successfully fetch comments with default pagination', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_COMMENTS }),
        { wrapper }
      );

      act(() => {
        result.current.trigger({
          parameters: { postId, page: 1, limit: 10 },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toBeDefined();
          expect(result.current.data?.data).toBeInstanceOf(Array);
          expect(result.current.data?.meta).toMatchObject({
            page: 1,
            limit: 10,
            hasNextPage: expect.any(Boolean),
            hasPreviousPage: false,
          });
        },
        { timeout: 3000 }
      );

      expect(result.current.error).toBeUndefined();
    });

    it('should filter comments by parentCommentId (nested replies)', async () => {
      const postId = await createTestPost();

      // First get top-level comments
      const topLevelHook = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_COMMENTS }),
        { wrapper }
      );

      act(() => {
        topLevelHook.result.current.trigger({
          parameters: { postId, page: 1, limit: 10, parentCommentId: null },
        });
      });

      await waitFor(() => {
        expect(topLevelHook.result.current.data).toBeDefined();
      });

      // All comments should have null parentCommentId
      const topLevelComments = topLevelHook.result.current.data?.data;
      expect(topLevelComments?.every((c: any) => c.parentCommentId === null)).toBe(true);
    });

    it('should handle pagination correctly', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_COMMENTS }),
        { wrapper }
      );

      act(() => {
        result.current.trigger({
          parameters: { postId, page: 2, limit: 5 },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data?.meta.page).toBe(2);
          expect(result.current.data?.meta.hasPreviousPage).toBe(true);
        },
        { timeout: 3000 }
      );
    });
  });

  describe(`CREATE_COMMENT: ${UseCasesConfig[UseCasesAliases.CREATE_COMMENT].endpoint}`, () => {
    it('should successfully create a new comment', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_COMMENT }),
        { wrapper }
      );

      const newComment = {
        content: 'This is my new comment!',
      };

      act(() => {
        result.current.trigger({
          parameters: { postId },
          body: newComment,
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            id: expect.any(String),
            postId: postId,
            content: newComment.content,
            author: expect.objectContaining({
              id: expect.any(String),
              username: expect.any(String),
            }),
          });
        },
        { timeout: 3000 }
      );
    });

    it('should successfully create a nested reply comment', async () => {
      const postId = await createTestPost();

      // First create a top-level comment
      const topLevelHook = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_COMMENT }),
        { wrapper }
      );

      act(() => {
        topLevelHook.result.current.trigger({
          parameters: { postId },
          body: { content: 'Top-level comment' },
        });
      });

      await waitFor(() => {
        expect(topLevelHook.result.current.data).toBeDefined();
      });

      const parentCommentId = topLevelHook.result.current.data?.id;

      // Now create a reply
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_COMMENT }),
        { wrapper }
      );

      act(() => {
        result.current.trigger({
          parameters: { postId },
          body: {
            content: 'This is a reply',
            parentCommentId,
          },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            content: 'This is a reply',
            parentCommentId: parentCommentId,
          });
        },
        { timeout: 3000 }
      );
    });

    it('should return validation error for empty content', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_COMMENT }),
        { wrapper }
      );

      act(() => {
        result.current
          .trigger({
            parameters: { postId },
            body: { content: '' },
          })
          .catch(() => {
            // Expected to throw
          });
      });

      await waitFor(
        () => {
          expect(result.current.error).toBeDefined();
        },
        { timeout: 3000 }
      );
    });

    it('should return validation error for content too long', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_COMMENT }),
        { wrapper }
      );

      const longContent = 'a'.repeat(501); // Exceeds 500 character limit

      act(() => {
        result.current
          .trigger({
            parameters: { postId },
            body: { content: longContent },
          })
          .catch(() => {
            // Expected to throw
          });
      });

      await waitFor(
        () => {
          expect(result.current.error).toBeDefined();
        },
        { timeout: 3000 }
      );
    });
  });

  describe(`DELETE_COMMENT: ${UseCasesConfig[UseCasesAliases.DELETE_COMMENT].endpoint}`, () => {
    it('should successfully delete a comment', async () => {
      const postId = await createTestPost();

      // First create a comment
      const createHook = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_COMMENT }),
        { wrapper }
      );

      act(() => {
        createHook.result.current.trigger({
          parameters: { postId },
          body: { content: 'Comment to delete' },
        });
      });

      await waitFor(() => {
        expect(createHook.result.current.data).toBeDefined();
        expect(createHook.result.current.data?.id).toBeDefined();

      });

      const commentId = createHook.result.current.data?.id!;

      // Now delete it
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.DELETE_COMMENT }),
        { wrapper }
      );

      act(() => {
        result.current.trigger({
          parameters: { postId, commentId },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            success: true,
            message: expect.any(String),
          });
        },
        { timeout: 3000 }
      );
    });

    it('should return 404 when deleting non-existent comment', async () => {
      const postId = await createTestPost();

      server.use(
        rest.delete(
          `${api.url}/posts/:postId/comments/:commentId`,
          (_req, res, ctx) => {
            return res(
              ctx.status(404),
              ctx.json({ message: 'Comment not found', error: 'NOT_FOUND' })
            );
          }
        )
      );

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.DELETE_COMMENT }),
        { wrapper }
      );

      act(() => {
        result.current
          .trigger({
            parameters: { postId, commentId: 'non-existent' },
          })
          .catch(() => {
            // Expected to throw
          });
      });

      await waitFor(
        () => {
          expect(result.current.error).toBeDefined();
        },
        { timeout: 3000 }
      );
    });
  });
});
