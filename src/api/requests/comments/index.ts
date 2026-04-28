import * as GetComments from './get-comments.request';
import * as CreateComment from './create-comment.request';
import * as DeleteComment from './delete-comment.request';

export const RequestsAliases = {
  ...GetComments.RequestsAliases,
  ...CreateComment.RequestsAliases,
  ...DeleteComment.RequestsAliases,
} as const;

export const RequestsConfig = {
  ...GetComments.RequestsConfig,
  ...CreateComment.RequestsConfig,
  ...DeleteComment.RequestsConfig,
} as const;

export type RequestType =
  GetComments.RequestType &
  CreateComment.RequestType &
  DeleteComment.RequestType;
