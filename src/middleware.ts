import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Skip all paths that should not be internationalized (api, _next, files)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
