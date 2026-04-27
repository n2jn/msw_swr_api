import { useEffect } from 'react';
import { UseCasesAliases } from '../requests';
import useRequest from './useRequest';

export const useDummyCall = () => {
  const { data, trigger: post, isLoading } = useRequest({
    key: UseCasesAliases.POST_AUTH_EMAIL_OTP,
  });

  useEffect(() => {
    post({
      body: {
        email: 'nico.dejean@toto.com'
      }
    });
  }, []);

  if (!isLoading && data)
    console.log("data", data)

  return {};
};
