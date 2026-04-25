import { redirect, type Handle } from '@sveltejs/kit';
import type { Session, User } from 'better-auth';

const BACKEND_URL = 'https://myuanggwe-api.ikhwan-satrio.deno.net';

const PROTECTED_ROUTES = [
  '/dashboard',
  '/transactions',
  '/wallets',
  '/categories',
  '/organizations/invitations',
  '/organizations/manage'
];

const AUTH_ROUTES = ['/login', '/register'];

export const handle: Handle = async ({ event, resolve }) => {
  // Skip static assets
  if (
    event.url.pathname.startsWith('/_app') ||
    event.url.pathname.startsWith('/favicon') ||
    event.url.pathname.includes('.')
  ) {
    return resolve(event);
  }

  try {
    const cookieHeader = event.request.headers.get('cookie') || '';

    const sessionRes = await fetch(`${BACKEND_URL}/api/layout`, {
      headers: {
        cookie: cookieHeader, // ✅ Forward cookie dari browser
      }
    });

    if (sessionRes.ok) {
      const data = await sessionRes.json() as {
        user: User,
        session: Session
      };

      if (data?.user) {
        event.locals.session = data.session;
        event.locals.user = data.user;
      }
    }
  } catch (err) {
    console.error('Session fetch error:', err);
  }

  const isProtected = PROTECTED_ROUTES.some(route =>
    event.url.pathname.startsWith(route)
  );

  if (isProtected && !event.locals.user) {
    return redirect(302, '/login');
  }

  if (AUTH_ROUTES.includes(event.url.pathname) && event.locals.user) {
    return redirect(302, '/dashboard');
  }

  return resolve(event);
};
