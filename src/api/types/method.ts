/**
 * @description constant object defining HTTP methods.
 */
export const Method = {
  POST: 'POST',
  GET: 'GET',
  PUT: 'PUT',
  DELETE: 'DELETE',
} as const;

export type MethodValue = (typeof Method)[keyof typeof Method];
