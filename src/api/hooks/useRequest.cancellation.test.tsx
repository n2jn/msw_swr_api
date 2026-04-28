import { act, renderHook } from '@testing-library/react-native';
import { server } from '../../../mocks/server';
import { UseCasesAliases } from '../requests';
import useRequest from './useRequest';


describe('Request Cancellation - useRequest hook', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());
  it("should abort request on unmount", async () => {
    const abortSpy = jest.spyOn(AbortController.prototype, "abort");

    const {result, unmount } = renderHook(() =>
      useRequest({
        key: UseCasesAliases.GET_USER_PROFILE,
      })
    );

    act(() => {
      result.current.trigger({parameters: {userId: 'jojo'}})
    });

    unmount();

    expect(abortSpy).toHaveBeenCalled();
    abortSpy.mockRestore();
  });

});
