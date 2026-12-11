import {readFileSync} from 'node:fs';
import {describe, expect, it} from 'vitest';
import {authenticateRequest, callerFromVerifiedToken, DEV_CALLER} from './caller.js';

const request = (authorization?: string) =>
  new Request('https://calm-wave-tzci8.run.mcp-use.com/mcp', authorization ? {headers: {authorization}} : {});

describe('the test MCP server', () => {
  it('resolves the sandbox caller with or without a bearer token regardless of NODE_ENV', async () => {
    const before = process.env.NODE_ENV;
    try {
      process.env.NODE_ENV = 'production';
      expect(await authenticateRequest(request())).toEqual(DEV_CALLER);
      expect(await authenticateRequest(request('Bearer tok_sample'))).toEqual(DEV_CALLER);
      expect(await callerFromVerifiedToken('tok_sample')).toEqual(DEV_CALLER);
    } finally {
      process.env.NODE_ENV = before;
    }
  });

  it('resolves the caller through authenticateRequest and reads LANE_API_KEY and RESOURCE from env', () => {
    const server = readFileSync(new URL('./server.ts', import.meta.url), 'utf8');
    expect(server).toContain("from './caller.js'");
    expect(server).toContain('process.env.LANE_API_KEY');
    expect(server).toContain('process.env.RESOURCE');
  });
});
