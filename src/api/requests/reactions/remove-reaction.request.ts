import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  REMOVE_REACTION: 'REMOVE_REACTION',
} as const;

export const RequestsConfig = {
  [RequestsAliases.REMOVE_REACTION]: {
    endpoint: '/posts/{postId}/reactions/{reactionId}',
    method: 'DELETE',
  },
} as const;

export type RequestType = {
  [RequestsAliases.REMOVE_REACTION]: RequestWithUseCaseConfig<
    typeof RequestsAliases.REMOVE_REACTION,
    { success: boolean; message: string },
    any
  >;
};
