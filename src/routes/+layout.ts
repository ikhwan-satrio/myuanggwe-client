import { QueryClient } from '@tanstack/svelte-query';
import { browser } from '$app/environment';
import { LayoutData } from '$lib/dto/response/layout';

export const load = async ({ fetch, depends }) => {
  depends('layout:data');

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        enabled: browser,
        retry: 2,
        retryDelay: 1000,
        staleTime: 30000,   // ✅ Cache 30 detik
      }
    }
  });

  try {
    const res = await fetch('https://myuanggwe-api.ikhwan-satrio.deno.net/api/layout', {
      credentials: 'include'
    });
    const json = await res.json();
    const data = new LayoutData(json);

    return {
      queryClient,
      ...data
    };
  } catch {
    return {
      queryClient,
      ...new LayoutData()
    };
  }
};
