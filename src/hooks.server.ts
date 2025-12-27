import { redirect } from '@sveltejs/kit';

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
  if (event.url.pathname.startsWith('/auth') ||
      event.cookies.get('session')) {
    return await resolve(event);
  }

  // 303 (See Other) is standard for POST requests
  // 307 (Temporary Redirect) is standard for GET requests
  throw redirect(307, '/auth');
}
