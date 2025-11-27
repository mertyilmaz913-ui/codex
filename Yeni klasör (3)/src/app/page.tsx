import Link from 'next/link';
import { createSupabaseServerClient } from '../lib/supabase/server';

type TraderProfile = {
  user_id: string;
  display_name: string;
  bio: string | null;
};

type TraderMeta = {
  price_per_minute?: string | null;
  rating?: string | null;
  categories?: string[] | null;
};

type TraderWithMeta = TraderProfile & { meta?: TraderMeta };

const fallbackTraders: TraderWithMeta[] = [
  {
    user_id: 'ada-yilmaz',
    display_name: 'Ada Yılmaz',
    bio: 'Opsiyon stratejileri ve risk yönetiminde 7 yıllık profesyonel deneyim.',
    meta: { price_per_minute: '4.50', rating: '4.9', categories: ['Opsiyon', 'Risk', 'Scalping'] },
  },
  {
    user_id: 'kerem-demir',
    display_name: 'Kerem Demir',
    bio: 'On-chain verilerle erken trend yakalayan swing trader ve topluluk mentoru.',
    meta: { price_per_minute: '3.75', rating: '4.8', categories: ['On-chain', 'Alts', 'Momentum'] },
  },
  {
    user_id: 'defne-arslan',
    display_name: 'Defne Arslan',
    bio: 'Makro sinyallerle BTC/ETH yönü belirleyen ve volatiliteyi fırsata çeviren stratejist.',
    meta: { price_per_minute: '5.00', rating: '5.0', categories: ['Makro', 'Opsiyon', 'Volatilite'] },
  },
];

const featureCards = [
  {
    title: 'Kişiselleştirilmiş seanslar',
    description: 'Hedeflerine göre hazırlanan 30-120 dakikalık çalışma planlarıyla ölçülebilir ilerleme.',
    icon: '🎯',
  },
  {
    title: 'Denetlenmiş uzmanlar',
    description: 'Gerçek performans verileri, müşteri yorumları ve risk profiliyle onaylı trader ağı.',
    icon: '🛡️',
  },
  {
    title: 'Anlık raporlama',
    description: 'Görüşme sonrası özet, işlem planı ve takip listesi otomatik olarak e-posta kutunda.',
    icon: '📈',
  },
];

const steps = [
  {
    title: 'Uzmanını seç',
    description: 'Strateji, risk profili ve fiyat filtresiyle sana en uygun traderı bul.',
  },
  {
    title: 'Randevuyu netleştir',
    description: 'Süreyi ve beklentilerini paylaş; uzman, çalışma formatını ve ön hazırlığı gönderir.',
  },
  {
    title: 'Sonuçları uygula',
    description: 'Görüşmeden sonra aksiyon maddelerini takip et, gerektiğinde yeni seans planla.',
  },
];

const stats = [
  { label: 'Ort. memnuniyet puanı', value: '4.9/5', note: 'Son 400 seans ortalaması' },
  { label: 'İlk 3 ayda hedefe ulaşanlar', value: '%68', note: 'Risk disiplinini oturtan kullanıcılar' },
  { label: 'Ort. saatlik ücret', value: '$240', note: 'Uzman başına fiyat şeffaflığı' },
];

export default async function HomePage() {
  const supabaseReady = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  let tradersWithMeta: TraderWithMeta[] = fallbackTraders;

  if (supabaseReady) {
    try {
      const supabase = createSupabaseServerClient();
      const { data: traders } = await supabase
        .from('profiles')
        .select('user_id, display_name, bio')
        .eq('role', 'trader')
        .eq('is_public', true)
        .limit(6);

      if (traders && traders.length) {
        const ids = traders.map((t) => t.user_id);
        const { data: meta } = await supabase
          .from('traders')
          .select('user_id, price_per_minute, rating, categories')
          .in('user_id', ids);

        const metaLookup = new Map((meta ?? []).map((item) => [item.user_id, item]));
        tradersWithMeta = traders.map((trader) => ({
          ...trader,
          meta: metaLookup.get(trader.user_id) ?? undefined,
        }));
      }
    } catch (error) {
      console.error('Trader listesi alınamadı', error);
    }
  }

  return (
    <section className="space-y-14">
      <header className="grid gap-10 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950 p-10 shadow-2xl shadow-slate-950/50 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <span className="pill w-fit">Uzman traderlarla büyüyün</span>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Eksper traderlardan birebir mentorluk alın.
            </h1>
            <p className="text-lg text-slate-200">
              TraderPro, deneyimli yatırımcılarla sizi aynı masaya oturtur. Stratejilerinizi keskinleştirin, riskinizi
              yönetin ve gerçek sonuçlara ulaşın.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="btn-primary" href="/traders">
              Uzmanları incele
            </Link>
            <Link className="btn-secondary" href="/sign-up">
              Uzman olarak başvur
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/5 bg-white/5 p-4 shadow-inner shadow-slate-900/60">
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="text-sm font-medium text-slate-300">{stat.label}</p>
                <p className="text-xs text-slate-400">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-cyan-400/5 to-emerald-400/10 blur-3xl" aria-hidden />
          <div className="relative space-y-4">
            <p className="badge w-fit">Canlı destek & hızlı eşleşme</p>
            <h2 className="text-2xl font-semibold text-white">Her görüşme için net aksiyon planı</h2>
            <p className="text-slate-300">
              Hazırlık dokümanı, seans sonrası özet ve takip listesi tek pakette gelir. Öğrendiklerini hemen uygulayıp
              performansını ölçebilirsin.
            </p>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-emerald-400" />
                Risk/ödül oranı, pozisyon boyutu ve tetikleyici seviyeleri birlikte belirlenir.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-sky-400" />
                Seans sonrası 48 saat boyunca sohbet desteği ve hızlı takip notları.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-cyan-400" />
                Opsiyonel portföy kontrolü: risk dağılımı, korelasyon ve hedef senaryolar.
              </li>
            </ul>
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-50">
              “TraderPro sayesinde kaldıraç disiplinimi oturttum ve üç ayda riskimi yarıya indirdim.” — Ceren K.
            </div>
          </div>
        </div>
      </header>

      <section id="neden" className="space-y-4">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Neden TraderPro?</h2>
            <p className="text-slate-300">Uzman doğrulaması, planlı ilerleme ve şeffaf fiyatlandırma aynı platformda.</p>
          </div>
          <span className="pill">Güvenli ödeme · Denetimli profiller</span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featureCards.map((feature) => (
            <article key={feature.title} className="card space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-lg">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="text-sm text-slate-300">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Öne çıkan uzmanlar</h2>
            <p className="text-slate-300">Profil detaylarını, fiyatlarını ve odaklandıkları stratejileri inceleyin.</p>
          </div>
          <Link className="btn-secondary" href="/traders">
            Tüm uzmanları gör
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {tradersWithMeta.map((trader) => {
            const meta = trader.meta;
            return (
              <article key={trader.user_id} className="card space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{trader.display_name}</h3>
                  <span className="badge">Onaylı</span>
                </div>
                <p className="text-sm text-slate-300">{trader.bio ?? 'Bu uzman henüz biyografi eklemedi.'}</p>
                {meta && (
                  <p className="text-sm text-slate-200">
                    {meta.price_per_minute ? `${Number(meta.price_per_minute).toFixed(2)} USD/dk` : 'Fiyat paylaşılmadı'} ·{' '}
                    {meta.rating ? `Puan ${Number(meta.rating).toFixed(1)}` : 'Yeni uzman'}
                  </p>
                )}
                {meta?.categories && meta.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {meta.categories.map((category) => (
                      <span key={category} className="pill">
                        {category}
                      </span>
                    ))}
                  </div>
                )}
                <Link className="btn-primary" href={`/traders/${trader.user_id}`}>
                  Profili incele
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section id="nasil-calisir" className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">Nasıl çalışır?</h2>
          <p className="text-slate-300">Üç adımda hedefe yönelik, sonuç odaklı bir mentorluk deneyimi.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="card space-y-2">
              <span className="pill w-fit">Adım {index + 1}</span>
              <h3 className="text-lg font-semibold text-white">{step.title}</h3>
              <p className="text-sm text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">Hazır olduğunuzda uzmanlarımız da hazır.</h2>
          <p className="text-slate-300">Kendi hızınızda ilerleyin, gerektiğinde aynı uzmanla tekrar çalışın.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link className="btn-primary" href="/traders">
            Eşleşme talebi gönder
          </Link>
          <Link className="btn-secondary" href="/sign-up">
            Uzman olarak katıl
          </Link>
        </div>
      </section>
    </section>
  );
}
