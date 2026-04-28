import * as GetReactions from './get-reactions.request';
import * as AddReaction from './add-reaction.request';
import * as RemoveReaction from './remove-reaction.request';

export const RequestsAliases = {
  ...GetReactions.RequestsAliases,
  ...AddReaction.RequestsAliases,
  ...RemoveReaction.RequestsAliases,
} as const;

export const RequestsConfig = {
  ...GetReactions.RequestsConfig,
  ...AddReaction.RequestsConfig,
  ...RemoveReaction.RequestsConfig,
} as const;

export type RequestType =
  GetReactions.RequestType &
  AddReaction.RequestType &
  RemoveReaction.RequestType;
