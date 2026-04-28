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

describe('Posts - useRequest hook', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  describe(`GET_POSTS: ${UseCasesConfig[UseCasesAliases.GET_POSTS].endpoint}`, () => {
    it('should successfully fetch posts with default pagination', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_POSTS }),
        { wrapper },
      );

      expect(result.current.isMutating).toBe(false);

      act(() => {
        result.current.trigger({
          parameters: { page: 1, limit: 10 },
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
        { timeout: 3000 },
      );

      expect(result.current.error).toBeUndefined();
    });

    it('should fetch posts with filters (tag, sortBy)', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_POSTS }),
        { wrapper },
      );

      act(() => {
        result.current.trigger({
          parameters: {
            page: 1,
            limit: 5,
            tag: 'test',
            sortBy: 'likesCount',
            order: 'desc',
          },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toBeDefined();
          expect(result.current.data?.data).toBeInstanceOf(Array);
        },
        { timeout: 3000 },
      );
    });

    it('should handle pagination correctly', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_POSTS }),
        { wrapper },
      );

      act(() => {
        result.current.trigger({
          parameters: { page: 2, limit: 5 },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data?.meta.page).toBe(2);
          expect(result.current.data?.meta.hasPreviousPage).toBe(true);
        },
        { timeout: 3000 },
      );
    });
  });

  describe(`GET_POST: ${UseCasesConfig[UseCasesAliases.GET_POST].endpoint}`, () => {
    it('should successfully fetch a single post by ID', async () => {
      // First get a post ID from the list
      const listHook = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_POSTS }),
        { wrapper },
      );

      act(() => {
        listHook.result.current.trigger({ parameters: { page: 1, limit: 1, sortBy: 'createdAt', order: 'asc' } });
      });

      await waitFor(() => {
        expect(listHook.result.current.data).toBeDefined();
        expect(listHook.result.current.data?.data[0].id).toBeDefined();

      });

      const postId = listHook.result.current.data?.data[0].id!;

      // Now fetch the specific post
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_POST }),
        { wrapper },
      );

      act(() => {
        expect(postId).toBeDefined()
        result.current.trigger({ parameters: { postId } });

      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            id: postId,
            content: expect.any(String),
            author: expect.objectContaining({
              id: expect.any(String),
              username: expect.any(String),
            }),
          });
        },
        { timeout: 3000 },
      );
    });

    it('should return 404 for non-existent post', async () => {
      server.use(
        rest.get(`${api.url}/posts/:postId`, (_req, res, ctx) => {
          return res(
            ctx.status(404),
            ctx.json({ message: 'Post not found', error: 'NOT_FOUND' }),
          );
        }),
      );

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_POST }),
        { wrapper },
      );

      act(() => {
        result.current.trigger({
          parameters: { postId: 'non-existent-id' },
        }).catch(() => {
          // Expected to throw
        });
      });

      await waitFor(
        () => {
          expect(result.current.error).toBeDefined();
        },
        { timeout: 3000 },
      );
    });
  });

  describe(`CREATE_POST: ${UseCasesConfig[UseCasesAliases.CREATE_POST].endpoint}`, () => {
    it('should successfully create a new post', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_POST }),
        { wrapper },
      );

      const newPost = {
        content: 'This is my new post!',
        imageUrls: ['https://example.com/image.jpg'],
        tags: ['test', 'demo'],
      };

      act(() => {
        result.current.trigger({ body: newPost });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            id: expect.any(String),
            content: newPost.content,
            imageUrls: newPost.imageUrls,
            tags: newPost.tags,
          });
        },
        { timeout: 3000 },
      );
    });

    it('should return validation error for empty content', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_POST }),
        { wrapper },
      );

      act(() => {
        result.current.trigger({
          body: { content: '' },
        }).catch(() => {
          // Expected to throw
        });
      });

      await waitFor(
        () => {
          expect(result.current.error).toBeDefined();
        },
        { timeout: 3000 },
      );
    });
  });

  describe(`UPDATE_POST: ${UseCasesConfig[UseCasesAliases.UPDATE_POST].endpoint}`, () => {
    it('should successfully update a post', async () => {
      // First create a post
      const createHook = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_POST }),
        { wrapper },
      );

      act(() => {
        createHook.result.current.trigger({
          body: { content: 'Original content' },
        });
      });

      await waitFor(() => {
        expect(createHook.result.current.data).toBeDefined();
        expect(createHook.result.current.data?.id).toBeDefined();
      });

      const postId = createHook.result.current.data?.id!;

      // Now update it
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.UPDATE_POST }),
        { wrapper },
      );

      const updatedContent = 'Updated content';

      act(() => {
        result.current.trigger({
          parameters: { postId },
          body: { content: updatedContent },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            id: postId,
            content: updatedContent,
          });
        },
        { timeout: 3000 },
      );
    });

    it('should return 404 when updating non-existent post', async () => {
      server.use(
        rest.put(`${api.url}/posts/:postId`, (_req, res, ctx) => {
          return res(
            ctx.status(404),
            ctx.json({ message: 'Post not found', error: 'NOT_FOUND' }),
          );
        }),
      );

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.UPDATE_POST }),
        { wrapper },
      );

      act(() => {
        result.current.trigger({
          parameters: { postId: 'non-existent' },
          body: { content: 'Updated' },
        }).catch(() => {
          // Expected to throw
        });
      });

      await waitFor(
        () => {
          expect(result.current.error).toBeDefined();
        },
        { timeout: 3000 },
      );
    });
  });

  describe(`DELETE_POST: ${UseCasesConfig[UseCasesAliases.DELETE_POST].endpoint}`, () => {
    it('should successfully delete a post', async () => {
      // First create a post
      const createHook = renderHook(
        () => useRequest({ key: UseCasesAliases.CREATE_POST }),
        { wrapper },
      );

      act(() => {
        createHook.result.current.trigger({
          body: { content: 'Post to delete' },
        });
      });

      await waitFor(() => {
        expect(createHook.result.current.data).toBeDefined();
        expect(createHook.result.current.data?.id).toBeDefined();

      });

      const postId = createHook.result.current.data?.id!;

      // Now delete it
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.DELETE_POST }),
        { wrapper },
      );

      act(() => {
        result.current.trigger({
          parameters: { postId },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            success: true,
            message: expect.any(String),
          });
        },
        { timeout: 3000 },
      );
    });

    it('should return 404 when deleting non-existent post', async () => {
      server.use(
        rest.delete(`${api.url}/posts/:postId`, (_req, res, ctx) => {
          return res(
            ctx.status(404),
            ctx.json({ message: 'Post not found', error: 'NOT_FOUND' }),
          );
        }),
      );

      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.DELETE_POST }),
        { wrapper },
      );

      act(() => {
        result.current.trigger({
          parameters: { postId: 'non-existent' },
        }).catch(() => {
          // Expected to throw
        });
      });

      await waitFor(
        () => {
          expect(result.current.error).toBeDefined();
        },
        { timeout: 3000 },
      );
    });
  });
});
