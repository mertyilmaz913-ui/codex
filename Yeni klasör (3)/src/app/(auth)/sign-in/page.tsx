import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '../../../lib/supabase/server';
import { SignInForm } from './sign-in-form';

export default async function SignInPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect('/');
  }

  return (
    <div className="card mx-auto max-w-md space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold">Giriş yap</h1>
        <p className="text-sm text-slate-300">TraderPro hesabınla devam ederek uzmanlara eriş.</p>
      </div>
      <SignInForm />
      <p className="text-sm text-slate-300">
        Henüz hesabın yok mu?{' '}
        <Link href="/sign-up" className="text-sky-300 underline-offset-4 hover:text-sky-200">
          Hemen kaydol
        </Link>
      </p>
    </div>
  );
}
