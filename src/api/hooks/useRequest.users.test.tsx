import { renderHook, waitFor } from '@testing-library/react-native';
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

describe('Users - useRequest hook', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  describe(`GET_USER_PROFILE: ${UseCasesConfig[UseCasesAliases.GET_USER_PROFILE].endpoint}`, () => {
    it('should successfully fetch user profile', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_USER_PROFILE }),
        { wrapper }
      );

      const userId = 'test-user-123';

      act(() => {
        result.current.trigger({
          parameters: { userId },
        });
      });

      await waitFor(
        () => {
          expect(result.current.data).toMatchObject({
            id: userId,
            username: expect.any(String),
            displayName: expect.any(String),
            email: expect.any(String),
            followersCount: expect.any(Number),
            followingCount: expect.any(Number),
            postsCount: expect.any(Number),
            createdAt: expect.any(String),
            isVerified: expect.any(Boolean),
          });
        },
        { timeout: 3000 }
      );

      expect(result.current.error).toBeUndefined();
    });

    it('should return 404 for non-existent user', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_USER_PROFILE }),
        { wrapper }
      );

      act(() => {
        result.current
          .trigger({
            parameters: { userId: 'non-existent' },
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

    it('should handle server error (500)', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_USER_PROFILE }),
        { wrapper }
      );

      act(() => {
        result.current
          .trigger({
            parameters: { userId: 'error-500' },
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

    it('should fetch different user profiles with correct data', async () => {
      const { result: result1 } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_USER_PROFILE }),
        { wrapper }
      );

      const { result: result2 } = renderHook(
        () => useRequest({ key: UseCasesAliases.GET_USER_PROFILE }),
        { wrapper }
      );

      // Fetch first user
      act(() => {
        result1.current.trigger({
          parameters: { userId: 'user-1' },
        });
      });

      await waitFor(() => {
        expect(result1.current.data).toBeDefined();
      });

      // Fetch second user
      act(() => {
        result2.current.trigger({
          parameters: { userId: 'user-2' },
        });
      });

      await waitFor(() => {
        expect(result2.current.data).toBeDefined();
      });

      // Verify they are different users
      expect(result1.current.data.id).toBe('user-1');
      expect(result2.current.data.id).toBe('user-2');
      expect(result1.current.data.id).not.toBe(result2.current.data.id);
    });
  });
});
