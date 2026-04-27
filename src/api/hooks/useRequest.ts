import { AxiosRequestConfig } from 'axios';
import { useState } from 'react';
import useSWRMutation from 'swr/mutation';
import { api } from '../../../config';
import { axiosInstance } from '../axios.config';
import { UseCasesAliasesKey, UseCasesConfig, UseCasesType } from '../requests';

interface Props<RequestAlias extends UseCasesAliasesKey> {
  key: RequestAlias;
  options?: object;
}

export default function useRequest<RequestAlias extends UseCasesAliasesKey>({
  key,
  options = { throwOnError: false },
}: Props<RequestAlias>) {
  const [isLoading, setIsLoading] = useState(false);
  //const { i18n } = useTranslation();

  // const buildApiEndpoint = (endpoint: string, urlParameters?: object) => {
  //   const mainUrl = api.url + endpoint;

  //   if (urlParameters && Object.keys(urlParameters).length > 0) {
  //     return mainUrl + '/' + urlParameters;
  //   }
  //   return mainUrl;
  // };

  const fetcher = async (
    _: RequestAlias,
    args: {
      arg: UseCasesType[RequestAlias]['extraArguments'];
    },
  ) => {
    setIsLoading(true);
    const data = args.arg || { parameters: undefined, body: undefined };
    const { parameters, body } = data;
    const method = UseCasesConfig[key]['method'];
    const endpoint = UseCasesConfig[key]['endpoint'];

    // create endpoint
    // const mainUrl = buildApiEndpoint(endpoint, parameters);

    // create header for request
    const headers = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      //Language: i18n.language.slice(0, 2),
    };

    // create config for request
    const config: AxiosRequestConfig = {
      url: api.url + endpoint,
      method: method,
      headers: headers,
      data: body && JSON.stringify(body),
      params: parameters,
    };

    // https://axios-http.com/docs/req_config
    const res = await axiosInstance.request(config);
    if (res.statusText !== 'OK') {
      const error = await res.data;
      throw error;
    }

    //console.log(res)

    return res.data;
  };

  const onSuccess = () => {
    setIsLoading(false);
  };

  const onError = () => {
    setIsLoading(false);
  };

  const { data, error, trigger, isMutating } = useSWRMutation<
    UseCasesType[RequestAlias]['payload'], // data
    UseCasesType[RequestAlias]['error'], // error
    any, // key
    UseCasesType[RequestAlias]['extraArguments'] // extra arguments for fetcher
  >(key, fetcher, {
    ...options,
    onSuccess,
    onError,
  });

  return {
    data,
    isMutating,
    isLoading,
    error,
    trigger,
    key
  };
}
