import { createAuthClient } from 'better-auth/svelte';
import {
  usernameClient,
  organizationClient
} from 'better-auth/client/plugins';

export const authClient = createAuthClient({
  plugins: [usernameClient(), organizationClient()],
  baseURL: import.meta.env.PROXY_URL
});
