import * as dotenv from 'dotenv';
import { Auth0Config } from '../lib/auth0-token-manager.interface';

/* Load env vars when importing this file*/
dotenv.config();

/**
   * Canton validator URL
   */
export const cantonValidatorUrl = process.env['CANTON_VALIDATOR_URL'];

/**
 * Auth0 configuration
 */
export const auth0Config: Auth0Config = {
  domain: process.env['AUTH0_DOMAIN'],
  clientId: process.env['AUTH0_CLIENT_ID'],
  audience: process.env['AUTH0_AUDIENCE'] || 'https://canton.network.global',
  username: process.env['AUTH0_USERNAME'],
  password: process.env['AUTH0_PASSWORD'],
};
