import { CreatePostInputDto, PostOutputDto } from '@/dto/post.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  CREATE_POST: 'CREATE_POST',
} as const;

export const RequestsConfig = {
  [RequestsAliases.CREATE_POST]: {
    endpoint: '/posts',
    method: 'POST',
  },
} as const;

export type RequestType = {
  [RequestsAliases.CREATE_POST]: RequestWithUseCaseConfig<
    typeof RequestsAliases.CREATE_POST,
    PostOutputDto,
    CreatePostInputDto
  >;
};
