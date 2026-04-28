import { GetReactionsQueryDto, ReactionsListOutputDto } from '@/dto/reaction.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  GET_REACTIONS: 'GET_REACTIONS',
} as const;

export const RequestsConfig = {
  [RequestsAliases.GET_REACTIONS]: {
    endpoint: '/posts/{postId}/reactions',
    method: 'GET',
  },
} as const;

export type RequestType = {
  [RequestsAliases.GET_REACTIONS]: RequestWithUseCaseConfig<
    typeof RequestsAliases.GET_REACTIONS,
    ReactionsListOutputDto,
    any,
    GetReactionsQueryDto
  >;
};
