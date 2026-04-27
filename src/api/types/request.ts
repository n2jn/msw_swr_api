import { MethodValue } from './method';
import { ExtractParams, IsAny, IsEmptyObject, Optional } from './utils';

/**
 * @description `ExtraArguments` type is used to define additional arguments for an API call.
 * It is a generic type that takes two type parameters:
 * - `EndpointParameters`: An object type representing the parameters of the endpoint.
 * - `PayloadToSend`: An object type representing the payload to be sent with the request.
 * The `Optional` utility type is used to make 'parameters' and 'body' optional based on certain conditions.
 */
type ExtraArguments<
  EndpointParameters extends object,
  PayloadToSend extends object,
> = Optional<
  {
    parameters: EndpointParameters;
    body: PayloadToSend;
  },
  // 'parameters' is optional if `EndpointParameters` is an empty object.
  // 'body' is optional if `PayloadToSend` is of type `any`.
  | (IsEmptyObject<EndpointParameters> extends true ? 'parameters' : never)
  | (IsAny<PayloadToSend> extends true ? 'body' : never)
>;

/**
 * @description `Request` type represents the structure of an API call.
 * It is a generic type with the following parameters:
 * - `Endpoint`: A string representing the endpoint path.
 * - `Method`: The HTTP method from `MethodValue`.
 * - `PayloadReceived`: An object type representing the payload received in response.
 * - `PayloadToSend`: An object type representing the payload to be sent (defaults to `any`).
 * The `Optional` utility type is used here to make 'extraArguments' optional based on certain conditions.
 */
export type Request<
  Endpoint extends string,
  Method extends MethodValue,
  PayloadReceived extends object,
  PayloadToSend extends object = any,
> = Optional<
  {
    extraArguments: ExtraArguments<ExtractParams<Endpoint>, PayloadToSend>;
    payload?: PayloadReceived;
    error?: { message: string };
    method: Method;
  },
  // 'extraArguments' is optional if no parameters are extracted from `Endpoint` or if `PayloadToSend` is `any`.
  IsEmptyObject<ExtractParams<Endpoint>> | IsAny<PayloadToSend> extends true
    ? 'extraArguments'
    : never
>;
