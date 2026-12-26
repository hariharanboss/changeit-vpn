import { VpnProfile } from '../types';

export const DEFAULT_PROFILES: VpnProfile[] = [
  {
    id: 'sg-singapore-stealth',
    name: 'Singapore (Stealth Gateway)',
    country: 'Singapore',
    countryCode: 'SG',
    endpoint: 'gateway.opentunnel.net',
    port: 443,
    protocol: 'Stealth-TLS',
    ping: 45,
  },
];
