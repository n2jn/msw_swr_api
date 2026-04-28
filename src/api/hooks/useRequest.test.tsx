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

describe('useRequest hook', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  describe(`POST_AUTH_EMAIL_OTP: ${UseCasesConfig[UseCasesAliases.POST_AUTH_EMAIL_OTP].endpoint}`, () => {
    it('should successfully request email OTP', async () => {
      const { result } = renderHook(
        () => useRequest({ key: UseCasesAliases.POST_AUTH_EMAIL_OTP }),
        { wrapper }
      );

      expect(result.current.isMutating).toBe(false);
      expect(result.current.data).toBeUndefined();

      act(() => {
        result.current.trigger({
          body: { email: 'test@example.com' },
        });
      });

      await waitFor(() => {
        expect(result.current.data).toEqual({
          message: 'OTP sent to email successfully',
          success: true,
        });
      }, { timeout: 3000 });

      expect(result.current.error).toBeUndefined();
      expect(result.current.isMutating).toBe(false);
    });
  });
});
