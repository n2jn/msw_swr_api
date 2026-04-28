import { AxiosRequestConfig } from 'axios';
import { useEffect, useRef } from 'react';
import useSWRMutation, { SWRMutationConfiguration } from 'swr/mutation';
import { axiosInstance } from '../axios.config';
import { UseCasesAliasesKey, UseCasesConfig, UseCasesType } from '../requests';

interface Props<RequestAlias extends UseCasesAliasesKey> {
  key: RequestAlias;
  options?: SWRMutationConfiguration<
    UseCasesType[RequestAlias]['payload'],
    UseCasesType[RequestAlias]['error'],
    any,
    UseCasesType[RequestAlias]['extraArguments']
  >;
}

export default function useRequest<RequestAlias extends UseCasesAliasesKey>({
  key,
  options,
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
          finalEndpoint = finalEndpoint.replaceAll(
            placeholder,
            encodeURIComponent(String((parameters as any)[paramKey])),
          );
          // Remove from params so it's not sent as query string
          delete remainingParams[paramKey];
        }
      });
    }

    const config: AxiosRequestConfig = {
      url: finalEndpoint,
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
      // Silently handle cancellation - don't set error state for cancelled requests
      if (error.name === 'CanceledError' || error.code === 'ERR_CANCELED') {
        return; // Return undefined, SWR won't update data or error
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
    reset,
  };
}
