import type { Metadata } from 'next';
import { LETTERS } from '@/lib/letters';
import '../globals.css';
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="nl" className={LETTERS}><body><main>{children}</main></body></html>;
}
