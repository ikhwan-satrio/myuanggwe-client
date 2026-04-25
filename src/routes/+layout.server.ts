import { LayoutData } from "$lib/dto/response/layout";

export const load = async ({ fetch, depends, request }) => {
  depends('layout:data');

  try {
    const res = await fetch('https://myuanggwe-api.ikhwan-satrio.deno.net/api/layout', {
      headers: {
        cookie: request.headers.get('cookie') || '',
      }
    });

    if (!res.ok) {
      return new LayoutData().toPlain(); // ✅ Plain object
    }

    const json = await res.json();
    return new LayoutData(json).toPlain(); // ✅ Plain object
  } catch (err) {
    console.error('Layout fetch error:', err);
    return new LayoutData().toPlain();
  }
};
