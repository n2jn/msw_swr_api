import { UseCasesAliases, UseCasesConfig } from '.';
import { Request } from '../types/request';

/**
 * @description `UseCasesAliasesKey` is a type representing all possible keys of `EndpointAliases`.
 */
export type UseCasesAliasesKey = keyof typeof UseCasesAliases;

/**
 * @description `UseCasesConfigValue` is a utility type that, given an endpoint alias key,
 * @returns the corresponding endpoint configuration (including the path and method).
 */
export type UseCasesConfigValue<K extends UseCasesAliasesKey> =
  (typeof UseCasesConfig)[K];

/**
 * @description `RequestWithUseCaseConfig` is a generic type that creates a `Call` type
 * with the endpoint and method derived from the specified endpoint alias.
 * It takes an alias, the expected payload type for the response, and the payload type for the request.
 */
export type RequestWithUseCaseConfig<
  Alias extends UseCasesAliasesKey,
  PayloadReceived extends object,
  PayloadToSend extends object = any,
  QueryParams extends object = any 
> = Request<
  UseCasesConfigValue<Alias>['endpoint'],
  UseCasesConfigValue<Alias>['method'],
  PayloadReceived,
  PayloadToSend,
  QueryParams
>;
