export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope?: string;
}

export interface CachedToken {
  token: string;
  expiresAt: number;
}

export interface Auth0Config {
  domain: string;
  clientId: string;
  audience: string;
  username: string;
  password: string;
}
