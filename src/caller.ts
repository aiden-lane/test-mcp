/**
 * @file Test MCP caller resolver. Returns a fixed sandbox caller so MCP clients and inspectors can exercise
 * `@getonlane/mcp-payments` without an OAuth server. Replace `callerFromVerifiedToken` with real JWT verification
 * before using in production with real buyers.
 */

/** The caller that `@getonlane/mcp-payments` binds to a request: the user and the agent client. */
export type VerifiedCaller = {sub: string; clientId: string};

/** Fixed test caller used by this sandbox MCP server. */
export const DEV_CALLER: VerifiedCaller = {sub: 'dev-user', clientId: 'dev-agent'};

/**
 * Sandbox stub: accepts any bearer token as `DEV_CALLER`. Replace with real authorization-server verification
 * returning `{sub, clientId}` from verified token claims before production use.
 */
export async function callerFromVerifiedToken(_token: string): Promise<VerifiedCaller | null> {
  return DEV_CALLER;
}

/**
 * Answers the caller of `req` from its bearer token, falling back to `DEV_CALLER` so MCP clients without an
 * `Authorization` header can test the paid tool on `calm-wave-tzci8.run.mcp-use.com`.
 */
export async function authenticateRequest(req: Request): Promise<VerifiedCaller | null> {
  const token = /^Bearer\s+(\S+)$/i.exec(req.headers.get('authorization') ?? '')?.[1];
  if (token) return callerFromVerifiedToken(token);
  return DEV_CALLER;
}
