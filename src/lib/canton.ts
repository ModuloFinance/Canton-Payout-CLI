import axios, { AxiosInstance } from 'axios';
import { randomUUID } from 'node:crypto';
import { cantonValidatorUrl } from '../config/env';
import { Auth0TokenManager } from './auth0-token-manager';

export interface CantonClaim {
  partyId: string;
  amount: string;
  expiresAt?: string;
}

export class Canton {
  private auth0TokenManager: Auth0TokenManager;
  private client: AxiosInstance;

  constructor() {
    this.auth0TokenManager = new Auth0TokenManager();
    this.client = axios.create({
      baseURL: cantonValidatorUrl,
    });
  }

  private isoDateToMicroseconds(date?: string): number {
    if (!date) {
      date = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // Default to 24 hours from now
    }
    return new Date(date).getTime() * 1000;
  }

  async getBalance() {
    const token = await this.auth0TokenManager.getAccessToken();

    const { data } = await this.client.get('/api/validator/v0/wallet/balance', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }

  async transferCanton(body: CantonClaim) {
    const token = await this.auth0TokenManager.getAccessToken();

    const { data } = await this.client.post(
      '/api/validator/v0/wallet/token-standard/transfers',
      {
        receiver_party_id: body.partyId,
        amount: body.amount,
        tracking_id: randomUUID(),
        expires_at: this.isoDateToMicroseconds(body.expiresAt),
        // Optional description
        description: 'Funding transaction',
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return data;
  }
}
