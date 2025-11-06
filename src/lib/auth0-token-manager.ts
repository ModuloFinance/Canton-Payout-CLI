import axios from 'axios';
import { auth0Config } from '../config/env';
import { Auth0Config, CachedToken, TokenResponse } from './auth0-token-manager.interface';

export class Auth0TokenManager {
  private config: Auth0Config;
  private cachedToken: CachedToken | null = null;
  private tokenRefreshPromise: Promise<string> | null = null;

  constructor() {
    this.config = auth0Config;
  }

    async getAccessToken(): Promise<string> {
    if (this.cachedToken && this.isTokenValid()) {
      return this.cachedToken.token;
    }

    if (this.tokenRefreshPromise) {
      return this.tokenRefreshPromise;
    }

    this.tokenRefreshPromise = this.fetchNewToken();

    try {
      const token = await this.tokenRefreshPromise;
      return token;
    } finally {
      this.tokenRefreshPromise = null;
    }
  }

  private isTokenValid(): boolean {
    if (!this.cachedToken) return false;

    const now = Date.now();
    const bufferTime = 5 * 60 * 1000; // 5 minutes in milliseconds

    return now < this.cachedToken.expiresAt - bufferTime;
  }

  private async fetchNewToken(): Promise<string> {
    try {
      const { data } = await axios.post<TokenResponse>(
        `https://${this.config.domain}/oauth/token`,
        {
          grant_type: 'password',
          client_id: this.config.clientId,
          audience: this.config.audience,
          username: this.config.username,
          password: this.config.password,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );

      const { access_token, expires_in } = data;

      this.cachedToken = {
        token: access_token,
        expiresAt: Date.now() + expires_in * 1000,
      };

      return access_token;
    } catch {
      throw new Error('Failed to fetch Auth0 token');
    }
  }

  async refreshToken(): Promise<string> {
    this.cachedToken = null;
    this.tokenRefreshPromise = null;
    return this.getAccessToken();
  }

  clearToken(): void {
    this.cachedToken = null;
    this.tokenRefreshPromise = null;
  }
}
