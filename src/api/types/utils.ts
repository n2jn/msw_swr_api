/**
 * @description utility type that makes a subset of properties in the type T optional.
 */
export type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;

/**
 * @description utility type to check if a type T is any
 */
export type IsAny<T> = 0 extends 1 & T ? true : false;

/**
 * @description checks if a type T is an empty object type.
 */
export type IsEmptyObject<T> = keyof T extends never ? true : false;

/**
 * @description utility type to extract route parameters from a string literal type that represents a route path.
 * It uses template literal types to destructure the string S
 */
export type ExtractParams<S extends string> =
  S extends `${infer _Start}/{${infer Param}}${infer Rest}`
    ? { [K in Param | keyof ExtractParams<Rest>]: string }
    : {};
