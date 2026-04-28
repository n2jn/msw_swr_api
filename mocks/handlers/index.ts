// mocks/handlers/index.ts
import { handlers as authHandlers } from './auth';
import { handlers as postsHandlers } from './posts';
import { handlers as commentsHandlers } from './comments';
import { handlers as reactionsHandlers } from './reactions';
import { handlers as usersHandlers } from './users';

// The root-level request handlers combine
// all the domain-based handlers into a single
// network description array.
export const handlers = [...authHandlers, ...postsHandlers, ...commentsHandlers, ...reactionsHandlers, ...usersHandlers];