import type { Token } from 'marked';

export const isCustomToken = <Custom extends { type: string }>(
  token: Token,
  type: Custom['type'],
): token is Token & Custom => token.type === type;
