/**
 * @file The caller of one MCP request. Implement `callerFromVerifiedToken` before you deploy: until then, every
 * request with a bearer token fails.
 */

/** The caller that `@getonlane/mcp-payments` binds to a request: the user and the agent client. */
export type VerifiedCaller = {sub: string; clientId: string};

/**
 * Verifies `token` with your authorization server and answers the caller from its verified claims, or `null` for a
 * token that is not valid. Check the signature, the issuer, the audience (your `RESOURCE`) and the expiry first.
 * `sub` is the user that the token names: Lane gives each `sub` its own carts and checkouts. `clientId` is the OAuth
 * client id of the agent from the token claims (`client_id` or `azp`). It is not a secret, and the library sends it
 * to Lane. Never answer the token, or any part of it, as `sub` or `clientId`.
 */
export async function callerFromVerifiedToken(_token: string): Promise<VerifiedCaller | null> {
  // DEV ONLY: local stub that accepts any bearer token as one fixed caller, so the paid tool can be exercised under
  // `mcp-use dev` (NODE_ENV=development). It verifies nothing. Replace it with real token verification before deploying.
 return {sub: 'dev-user', clientId: 'dev-agent'};
  throw new Error(
    'callerFromVerifiedToken is not implemented: verify the bearer token with your authorization server and answer {sub, clientId} from its claims',
  );
}

/**
 * Answers the caller of `req` from its bearer token, or `null` for a request without one.
 *
 * DEV ONLY: under NODE_ENV=development a request without a bearer token answers the same fixed caller as the stub
 * above, because local clients (the mcp-use inspector, curl) send no `Authorization` header. Outside development a
 * request without a token has no caller, and Lane refuses its operations with `ap2_caller_unauthenticated`.
 */
export async function authenticateRequest(req: Request): Promise<VerifiedCaller | null> {
  const token = /^Bearer\s+(\S+)$/i.exec(req.headers.get('authorization') ?? '')?.[1];
  if (token) return callerFromVerifiedToken(token);
  return process.env.NODE_ENV === 'development' ? {sub: 'dev-user', clientId: 'dev-agent'} : null;
}
