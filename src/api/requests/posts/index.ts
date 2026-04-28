import * as GetPosts from './get-posts.request';
import * as GetPost from './get-post.request';
import * as CreatePost from './create-post.request';
import * as UpdatePost from './update-post.request';
import * as DeletePost from './delete-post.request';

export const RequestsAliases = {
  ...GetPosts.RequestsAliases,
  ...GetPost.RequestsAliases,
  ...CreatePost.RequestsAliases,
  ...UpdatePost.RequestsAliases,
  ...DeletePost.RequestsAliases,
} as const;

export const RequestsConfig = {
  ...GetPosts.RequestsConfig,
  ...GetPost.RequestsConfig,
  ...CreatePost.RequestsConfig,
  ...UpdatePost.RequestsConfig,
  ...DeletePost.RequestsConfig,
} as const;

export type RequestType =
  GetPosts.RequestType &
  GetPost.RequestType &
  CreatePost.RequestType &
  UpdatePost.RequestType &
  DeletePost.RequestType;
