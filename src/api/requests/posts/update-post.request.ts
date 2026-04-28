import { UpdatePostInputDto, PostOutputDto } from '@/dto/post.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  UPDATE_POST: 'UPDATE_POST',
} as const;

export const RequestsConfig = {
  [RequestsAliases.UPDATE_POST]: {
    endpoint: '/posts/{postId}',
    method: 'PUT',
  },
} as const;

export type RequestType = {
  [RequestsAliases.UPDATE_POST]: RequestWithUseCaseConfig<
    typeof RequestsAliases.UPDATE_POST,
    PostOutputDto,
    UpdatePostInputDto
  >;
};
