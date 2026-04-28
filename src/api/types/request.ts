import { MethodValue } from './method';
import { ExtractParams, IsAny, IsEmptyObject, Optional } from './utils';


/**
 * Merge EndpointParameters and QueryParams based on what's available
 * - If QueryParams is 'any' (default): use only EndpointParameters
 * - If EndpointParameters is empty: use only QueryParams
 * - If both exist: merge them with &
 */
type MergeParams<
  EndpointParameters extends object,
  QueryParams extends object | any
> =
  IsAny<QueryParams> extends true
    ? IsEmptyObject<EndpointParameters> extends true
      ? never  // Both empty/any - return empty object (will be optional)
      : EndpointParameters  // Only EndpointParameters exists
    : IsEmptyObject<EndpointParameters> extends true
      ? QueryParams  // Only QueryParams exists
      : EndpointParameters & QueryParams;  // Both exist - merge them

/**
 * @description `ExtraArguments` type is used to define additional arguments for an API call.
 * - `EndpointParameters`: URL path parameters extracted from endpoint (e.g., {postId})
 * - `QueryParams`: Query string parameters (e.g., page, limit, filters)
 * - `PayloadToSend`: Request body for POST/PUT requests
 * - `headers`: Optional custom headers for this specific request
 *
 * The `Optional` utility makes 'parameters' and 'body' optional based on whether they're needed.
 */
type ExtraArguments<
  EndpointParameters extends object,
  QueryParams extends object | any,
  PayloadToSend extends object | any,
> = Optional<
  {
    parameters: MergeParams<EndpointParameters, QueryParams>;
    body: PayloadToSend;
  },
  // 'parameters' is optional only if BOTH EndpointParameters and QueryParams are empty/any
  | (MergeParams<EndpointParameters, QueryParams> extends never
        ? 'parameters'
        : never)
  // 'body' is optional if PayloadToSend is 'any'
  | (IsAny<PayloadToSend> extends true ? 'body' : never)
>;

/**
 * @description `Request` type represents the structure of an API call.
 *
 * Generic parameters:
 * - `Endpoint`: Endpoint path (e.g., '/posts/{postId}')
 * - `Method`: HTTP method (GET, POST, PUT, DELETE, etc.)
 * - `PayloadReceived`: Response payload type
 * - `PayloadToSend`: Request body type (defaults to 'any' for GET requests)
 * - `QueryParams`: Query string parameters type (defaults to 'any' if none)
 *
 * The type automatically:
 * - Extracts URL parameters from the endpoint string
 * - Merges URL parameters with query parameters
 * - Makes 'extraArguments' optional when not needed
 */
export type Request<
  Endpoint extends string,
  Method extends MethodValue,
  PayloadReceived extends object,
  PayloadToSend extends object | any,
  QueryParams extends object | any
> = Optional<
  {
    extraArguments: ExtraArguments<ExtractParams<Endpoint>, QueryParams, PayloadToSend>;
    payload?: PayloadReceived;
    error?: { message: string };
    method: Method;
  },
  // 'extraArguments' is optional if both parameters and body are not needed
  MergeParams<ExtractParams<Endpoint>, QueryParams> extends never ?
     IsAny<PayloadToSend> extends true ?
        'extraArguments'
        : never
      : never
>;
