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

describe('Reactions - useRequest hook', () => {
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
        body: { content: 'Test post for reactions' },
      });
    });

    await waitFor(() => {
      expect(createHook.result.current.data).toBeDefined();
      expect(createHook.result.current.data?.id).toBeDefined();
    });

    return createHook.result.current.data?.id!;
  };

  describe(`GET_REACTIONS: ${UseCasesConfig[UseCasesAliases.GET_REACTIONS].endpoint}`, () => {
    it('should successfully fetch reactions with default pagination', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_REACTIONS }),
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

    it('should filter reactions by type', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_REACTIONS }),
        { wrapper }
      );

      act(() => {
        result.current.trigger({
          parameters: { postId, page: 1, limit: 10, reactionType: 'like' },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toBeDefined();
          const reactions = result.current.data?.data;
          expect(reactions?.every((r: any) => r.reactionType === 'like')).toBe(true);
        },
        { timeout: 3000 }
      );
    });

    it('should handle pagination correctly', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_REACTIONS }),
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

  describe(`ADD_REACTION: ${UseCasesConfig[UseCasesAliases.ADD_REACTION].endpoint}`, () => {
    it('should successfully add a like reaction (default)', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.ADD_REACTION }),
        { wrapper }
      );

      act(() => {
        result.current.trigger({
          parameters: { postId },
          body: {
            reactionType: 'like'
          },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            id: expect.any(String),
            postId: postId,
            reactionType: 'like',
            user: expect.objectContaining({
              id: expect.any(String),
              username: expect.any(String),
            }),
          });
        },
        { timeout: 3000 }
      );
    });

    it('should successfully add a heart reaction', async () => {
      const postId = await createTestPost();

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.ADD_REACTION }),
        { wrapper }
      );

      act(() => {
        result.current.trigger({
          parameters: { postId },
          body: { reactionType: 'heart' },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            reactionType: 'heart',
          });
        },
        { timeout: 3000 }
      );
    });

    it('should return 409 for duplicate reaction', async () => {
      const postId = await createTestPost();

      // First add a reaction
      const firstHook = renderHook(
        () => useRequest({ key: UseCasesAliases.ADD_REACTION }),
        { wrapper }
      );

      act(() => {
        firstHook.result.current.trigger({
          parameters: { postId },
          body: { reactionType: 'like' },
        });
      });

      await waitFor(() => {
        expect(firstHook.result.current.data).toBeDefined();
      });

      // Now try to add the same reaction again
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.ADD_REACTION }),
        { wrapper }
      );

      act(() => {
        result.current
          .trigger({
            parameters: { postId },
            body: { reactionType: 'like' },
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

  describe(`REMOVE_REACTION: ${UseCasesConfig[UseCasesAliases.REMOVE_REACTION].endpoint}`, () => {
    it('should successfully remove a reaction', async () => {
      const postId = await createTestPost();

      // First add a reaction
      const addHook = renderHook(
        () => useRequest({ key: UseCasesAliases.ADD_REACTION }),
        { wrapper }
      );

      act(() => {
        addHook.result.current.trigger({
          parameters: { postId },
          body: { reactionType: 'like' },
        });
      });

      await waitFor(() => {
        expect(addHook.result.current.data).toBeDefined();
        expect(addHook.result.current.data?.id).toBeDefined();

      });

      const reactionId = addHook.result.current.data?.id!;

      // Now remove it
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.REMOVE_REACTION }),
        { wrapper }
      );

      act(() => {
        result.current.trigger({
          parameters: { postId, reactionId },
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

    it('should return 404 when removing non-existent reaction', async () => {
      const postId = await createTestPost();

      server.use(
        rest.delete(
          `${api.url}/posts/:postId/reactions/:reactionId`,
          (_req, res, ctx) => {
            return res(
              ctx.status(404),
              ctx.json({ message: 'Reaction not found', error: 'NOT_FOUND' })
            );
          }
        )
      );

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.REMOVE_REACTION }),
        { wrapper }
      );

      act(() => {
        result.current
          .trigger({
            parameters: { postId, reactionId: 'non-existent' },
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
