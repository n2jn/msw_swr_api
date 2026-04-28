import { AxiosRequestConfig } from 'axios';
import { useEffect, useRef } from 'react';
import useSWRMutation from 'swr/mutation';
import { api } from '../../../config';
import { axiosInstance } from '../axios.config';
import { UseCasesAliasesKey, UseCasesConfig, UseCasesType } from '../requests';

interface Props<RequestAlias extends UseCasesAliasesKey> {
  key: RequestAlias;
  options?: object;
}

/**
 * Type-safe hook for making API requests with SWR mutations
 *
 * Features:
 * - Automatic request cancellation on unmount
 * - URL parameter interpolation
 * - Query parameter support
 * - Type-safe request/response
 *
 * @example
 * // Basic request
 * const { data, error, trigger, isMutating } = useRequest({
 *   key: UseCasesAliases.POST_AUTH_EMAIL_OTP
 * });
 * await trigger({ body: { email: 'test@example.com' } });
 *
 * @example
 * // With query parameters (pagination, filters)
 * await trigger({
 *   parameters: { page: 1, limit: 10, status: 'active' },
 *   body: { ... }
 * });
 *
 * @example
 * // Manual cancellation
 * const { trigger, reset } = useRequest({ key: UseCasesAliases.GET_POSTS });
 * const promise = trigger({ parameters: { page: 1 } });
 * // Cancel if needed (e.g., user navigated away)
 * reset();
 */
export default function useRequest<RequestAlias extends UseCasesAliasesKey>({
  key,
  options = { throwOnError: false },
}: Props<RequestAlias>) {
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetcher = async (
    _: RequestAlias,
    args: {
      arg: UseCasesType[RequestAlias]['extraArguments'];
    },
  ) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const data = args?.arg ?? {};
    const { parameters, body } = data;
    const method = UseCasesConfig[key]['method'];
    const endpoint = UseCasesConfig[key]['endpoint'];

    // Interpolate URL parameters
    let finalEndpoint: string = endpoint;
    const remainingParams: any = { ...(parameters || {}) };

    if (parameters) {
      Object.keys(parameters).forEach((paramKey) => {
        const placeholder = `{${paramKey}}`;
        if (finalEndpoint.includes(placeholder)) {
          finalEndpoint = finalEndpoint.replace(
            placeholder,
            encodeURIComponent(String((parameters as any)[paramKey])),
          );
          // Remove from params so it's not sent as query string
          delete remainingParams[paramKey];
        }
      });
    }

    const config: AxiosRequestConfig = {
      url: api.url + finalEndpoint,
      method: method,
      data: body,
      params: remainingParams,
      validateStatus: (status) => status < 400,
      signal: controller.signal,
    };

    try {
      const res = await axiosInstance.request(config);
      return res.data;
    } catch (error: any) {
      if (error.name === 'CanceledError' || error.code === 'ERR_CANCELED') {
        throw new Error('Request was cancelled');
      }
      throw error;
    }
  };

  const { data, error, trigger, isMutating, reset } = useSWRMutation<
    UseCasesType[RequestAlias]['payload'], // data
    UseCasesType[RequestAlias]['error'], // error
    any, // key
    UseCasesType[RequestAlias]['extraArguments'] // extra arguments for fetcher
  >(key, fetcher, options);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return {
    data,
    isMutating,
    error,
    trigger,
    reset, // Exposes reset for manual cancellation
  };
}
