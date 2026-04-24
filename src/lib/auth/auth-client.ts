import { createAuthClient } from 'better-auth/svelte';
import {
  usernameClient,
  organizationClient
} from 'better-auth/client/plugins';

export const authClient = createAuthClient({
  plugins: [usernameClient(), organizationClient()],
  baseURL: "https://myuanggwe-api.ikhwan-satrio.deno.net",
  fetchOptions: {
    credentials: "include"
  },
});
