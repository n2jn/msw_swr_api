import { AddReactionInputDto, ReactionOutputDto } from '@/dto/reaction.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  ADD_REACTION: 'ADD_REACTION',
} as const;

export const RequestsConfig = {
  [RequestsAliases.ADD_REACTION]: {
    endpoint: '/posts/{postId}/reactions',
    method: 'POST',
  },
} as const;

export type RequestType = {
  [RequestsAliases.ADD_REACTION]: RequestWithUseCaseConfig<
    typeof RequestsAliases.ADD_REACTION,
    ReactionOutputDto,
    AddReactionInputDto    
  >;
};
