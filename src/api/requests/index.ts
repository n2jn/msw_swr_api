import * as Auth from './auth';
import * as Posts from './posts';
import * as Comments from './comments';
import * as Reactions from './reactions';
import * as Users from './users';

export const UseCasesAliases = {
  ...Auth.RequestsAliases,
  ...Posts.RequestsAliases,
  ...Comments.RequestsAliases,
  ...Reactions.RequestsAliases,
  ...Users.RequestsAliases,
} as const;

export const UseCasesConfig = {
  ...Auth.RequestsConfig,
  ...Posts.RequestsConfig,
  ...Comments.RequestsConfig,
  ...Reactions.RequestsConfig,
  ...Users.RequestsConfig,
} as const;

export type UseCasesType = Auth.RequestType & Posts.RequestType & Comments.RequestType & Reactions.RequestType & Users.RequestType

export * from './use-cases.type';
