import Link from 'next/link';

const navLinks = [
  { href: '/traders', label: 'Uzmanlar' },
  { href: '#nasil-calisir', label: 'Nasıl çalışır?' },
  { href: '#neden', label: 'Neden TraderPro?' },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 via-emerald-400 to-cyan-500 text-slate-950 shadow-lg shadow-sky-700/30">
            TP
          </span>
          <div>
            <div className="leading-tight">TraderPro</div>
            <p className="text-xs font-normal text-slate-300">Eksper yatırımcı ağı</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link className="btn-secondary" href="/sign-in">
            Giriş yap
          </Link>
          <Link className="btn-primary" href="/sign-up">
            Uzman ol
          </Link>
        </div>
      </div>
    </header>
  );
}
