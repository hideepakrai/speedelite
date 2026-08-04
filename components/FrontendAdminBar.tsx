import Link from 'next/link';
import { cookies } from 'next/headers';
import { OPERATOR_ROLES, SESSION_COOKIE, verifySessionToken } from '@/lib/auth';

export default async function FrontendAdminBar({ locale }: { locale: string }) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = verifySessionToken(token);
  if (!session || !OPERATOR_ROLES.includes(session.role)) return null;
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return (
    <div className="sticky top-0 z-[10000] flex min-h-10 items-center justify-between border-b border-[#F4D693]/20 bg-black/95 px-4 py-2 text-xs text-white backdrop-blur">
      <div className="flex items-center gap-3"><strong className="text-[#F4D693]">Kalp operator</strong><span className="text-white/50">{session.role.replaceAll('_', ' ')}</span></div>
      <Link className="text-[#F4D693] hover:underline" href={`${prefix}/admin`}>Open Admin</Link>
    </div>
  );
}
