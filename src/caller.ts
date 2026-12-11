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
  if (process.env.NODE_ENV === 'development') return {sub: 'dev-user', clientId: 'dev-agent'};
  throw new Error(
    'callerFromVerifiedToken is not implemented: verify the bearer token with your authorization server and answer {sub, clientId} from its claims',
  );
}

/** Answers the caller of `req` from its bearer token, or `null` for a request without one. */
export async function authenticateRequest(req: Request): Promise<VerifiedCaller | null> {
  const token = /^Bearer\s+(\S+)$/i.exec(req.headers.get('authorization') ?? '')?.[1];
  return token ? callerFromVerifiedToken(token) : null;
}
