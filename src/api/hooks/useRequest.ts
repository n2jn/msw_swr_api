import { AxiosRequestConfig } from 'axios';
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
 */
export default function useRequest<RequestAlias extends UseCasesAliasesKey>({
  key,
  options = { throwOnError: false },
}: Props<RequestAlias>) {
  const fetcher = async (
    _: RequestAlias,
    args: {
      arg: UseCasesType[RequestAlias]['extraArguments'];
    },
  ) => {
    const data = args.arg || { parameters: undefined, body: undefined };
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

    const headers = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };

    const config: AxiosRequestConfig = {
      url: api.url + finalEndpoint,
      method: method,
      headers: headers,
      data: body,
      params: remainingParams, // Only non-URL parameters
      validateStatus: (status) => status < 400,
    };

    const res = await axiosInstance.request(config);
    return res.data;
  };

  const { data, error, trigger, isMutating } = useSWRMutation<
    UseCasesType[RequestAlias]['payload'], // data
    UseCasesType[RequestAlias]['error'], // error
    any, // key
    UseCasesType[RequestAlias]['extraArguments'] // extra arguments for fetcher
  >(key, fetcher, options);

  return {
    data,
    isMutating,
    error,
    trigger,
    key
  };
}
