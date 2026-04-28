import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  DELETE_POST: 'DELETE_POST',
} as const;

export const RequestsConfig = {
  [RequestsAliases.DELETE_POST]: {
    endpoint: '/posts/{postId}',
    method: 'DELETE',
  },
} as const;

export type RequestType = {
  [RequestsAliases.DELETE_POST]: RequestWithUseCaseConfig<
    typeof RequestsAliases.DELETE_POST,
    { success: boolean; message: string },
    any
  >;
};
