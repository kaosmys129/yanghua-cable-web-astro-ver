{
  "name": "yanghua-astro-frontend",
  "type": "module",
  "version": "0.0.1",
  "scripts": {
    "dev": "astro dev --port 3002",
    "start": "astro dev --port 3002",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "@astrojs/react": "^3.6.2",
    "@astrojs/tailwind": "^5.1.2",
    "@astrojs/typescript": "^1.6.1",
    "@strapi/client": "^1.4.0",
    "astro": "^4.16.18",
    "astro-i18next": "^1.0.0-beta.21",
    "axios": "^1.11.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "framer-motion": "^12.23.12",
    "i18next": "^23.17.2",
    "lucide-react": "^0.532.0",
    "markdown-to-jsx": "^7.7.13",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-error-boundary": "^6.0.0",
    "react-intersection-observer": "^9.16.0",
    "react-markdown": "^10.1.0",
    "react-use-measure": "^2.1.7",
    "recharts": "^3.1.0",
    "rehype-raw": "^7.0.0",
    "remark-gfm": "^4.0.1",
    "tailwind-merge": "^3.3.1",
    "tailwindcss": "^4"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.4",
    "@types/node": "^20.19.13",
    "@types/react": "^18.3.17",
    "@types/react-dom": "^18.3.5",
    "typescript": "^5.7.3"
  }
}import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './src/lib/i18n';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
});

export default function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  console.log('[middleware] pathname:', pathname);
  console.log('[middleware] processing pathname:', pathname);

  // Skip static assets, API and Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/videos') ||
    pathname.startsWith('/data') ||
    pathname === '/favicon.ico' ||
    pathname === '/manifest.json' ||
    pathname === '/service-worker.js' ||
    /\.[a-zA-Z0-9]{2,5}$/.test(pathname) // files with extensions
  ) {
    return NextResponse.next();
  }

  // Handle /news to /articles redirect
  if (pathname === '/news' || pathname.startsWith('/news/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace('/news', `/${defaultLocale}/articles`);
    console.log('[middleware] redirect news to articles ->', url.pathname);
    return NextResponse.redirect(url);
  }

  // Handle locale-prefixed /blogs paths - redirect to articles (check first)
  if (pathname.match(/^\/[a-z]{2}\/blogs(\/.*)?$/)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace('/blogs', '/articles');
    console.log('[middleware] redirect locale blogs to articles ->', url.pathname);
    const response = NextResponse.redirect(url);
    response.headers.set('X-Middleware-Debug', 'locale-blogs-redirect');
    return response;
  }

  // Handle /blogs and /blogs/[id] paths - redirect to articles
  if (pathname === '/blogs' || pathname.startsWith('/blogs/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace('/blogs', `/${defaultLocale}/articles`);
    console.log('[middleware] redirect blogs to articles ->', url.pathname);
    return NextResponse.redirect(url);
  }
  
  // Handle /articles and /articles/[id] paths without locale prefix
  if (pathname === '/articles' || pathname.startsWith('/articles/')) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    console.log('[middleware] redirect articles ->', url.pathname);
    return NextResponse.redirect(url);
  }
  
  // Handle /projects and /projects/[id] paths without locale prefix
  if (pathname === '/projects' || pathname.startsWith('/projects/')) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    console.log('[middleware] redirect projects ->', url.pathname);
    return NextResponse.redirect(url);
  }

  // Handle root '/' redirect
  if (pathname === '/' || pathname === '') {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}`;
    console.log('[middleware] redirect ->', url.pathname);
    return NextResponse.redirect(url);
  }

  // Special handling for undefined locale paths - redirect to valid locale
  if (pathname.startsWith('/undefined/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace('/undefined/', `/${defaultLocale}/`);
    console.log('[middleware] fix undefined locale ->', url.pathname);
    return NextResponse.redirect(url);
  }

  // Enhanced locale validation for dynamic routes
  const pathSegments = pathname.split('/').filter(Boolean);
  if (pathSegments.length > 0) {
    const potentialLocale = pathSegments[0];
    
    // If the first segment looks like a locale but isn't valid, redirect to default locale
    if (potentialLocale.length === 2 && /^[a-z]{2}$/.test(potentialLocale) && !locales.includes(potentialLocale as any)) {
      const url = request.nextUrl.clone();
      url.pathname = `/${defaultLocale}/${pathSegments.slice(1).join('/')}`;
      console.log('[middleware] invalid locale redirect ->', url.pathname);
      return NextResponse.redirect(url);
    }
  }

  // Fallback to next-intl middleware for all other paths
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.).*)',
  ]
};