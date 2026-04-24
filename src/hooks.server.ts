import { redirect, type Handle } from '@sveltejs/kit';
import type { Session, User } from 'better-auth';

export const handler: Handle = async ({ event, resolve }) => {
  // Fetch current session from Better Auth
  const session = await (await event.fetch("'https://myuanggwe-api.ikhwan-satrio.deno.net/api/layout", { credentials: "include" })).json() as {
    user: User,
    session: Session
  }

  // Make session and user available on server
  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  }

  if (
    [
      '/dashboard',
      '/transactions',
      '/wallets',
      '/categories',
      '/organizations/invitations',
      'organizations/manage'
    ].includes(event.url.pathname) &&
    !event.locals.user
  ) {
    return redirect(302, '/login');
  }

  if (['/login', '/register'].includes(event.url.pathname) && event.locals.user) {
    return redirect(302, '/');
  }

  return resolve(event);
};
