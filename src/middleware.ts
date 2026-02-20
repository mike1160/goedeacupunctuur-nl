import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { locales } from './i18n/translations';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const pathnameHasLocale = locales.some((locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`);

  if (pathnameHasLocale) return NextResponse.next();

  const locale = request.cookies.get('NEXT_LOCALE')?.value || request.nextUrl.searchParams.get('locale') || 'nl';
  const validLocale = locales.includes(locale as typeof locales[number]) ? locale : 'nl';

  const newUrl = new URL(`/${validLocale}${pathname}`, request.url);
  return NextResponse.redirect(newUrl);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
