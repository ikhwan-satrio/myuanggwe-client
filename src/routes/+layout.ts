import { QueryClient } from '@tanstack/svelte-query';
import { browser } from '$app/environment';

export const load = async ({ data }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        enabled: browser,
        retry: 1,
        retryDelay: 1000,
        staleTime: 30000,
      }
    }
  });

  return {
    queryClient,
    ...data
  };
};
