import type { Metadata } from 'next';
import { insights, cta, site } from '@/lib/content';
import { CTA } from '@/components/sections/CTA';
import { Reveal, staggerContainer, staggerItem } from '@/components/motion/Reveal';
import { EditorialRule } from '@/components/ui/EditorialRule';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Notes from the field — drawn from our practice.',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-SG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function InsightsPage() {
  const featured = insights.articles[0];
  const rest = insights.articles.slice(1);

  return (
    <>
      <section className="bg-ivory pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7">
              <span className="block w-[60px] h-px bg-gold-500" />
              <span className="eyebrow">{insights.eyebrow}</span>
            </div>
            <h1
              className="font-display font-medium text-navy-900 leading-[1.05] tracking-[-0.04em] text-balance"
              style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
            >
              {insights.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {insights.headline.italic}
              </em>
            </h1>
            <p className="mt-7 text-[17px] leading-[1.75] text-slate-soft max-w-2xl text-pretty">
              {insights.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="pb-8 bg-ivory">
        <div className="container-editorial">
          <Reveal className="group block">
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-gold-500/10 rounded-2xl p-8 lg:p-12 transition-all duration-300 ease-editorial hover:border-gold-500/25 hover:shadow-lg cursor-pointer">
              <div className="lg:col-span-3">
                <span className="text-[11px] font-semibold uppercase tracking-[2px] text-gold-700">
                  Featured
                </span>
                <div className="mt-3 text-[13px] text-slate-soft">
                  {formatDate(featured.date)} · {featured.readTime}
                </div>
              </div>
              <div className="lg:col-span-9">
                <div className="text-[12px] font-semibold uppercase tracking-[1.5px] text-gold-700 mb-3">
                  {featured.category}
                </div>
                <h2 className="font-display font-medium text-[28px] lg:text-[36px] text-navy-900 leading-[1.15] tracking-tight text-balance group-hover:text-gold-700 transition-colors duration-300">
                  {featured.title}
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-slate-soft max-w-2xl">
                  {featured.excerpt}
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Grid */}
      <section className="section bg-ivory pt-8">
        <div className="container-editorial">
          <div className="flex items-center gap-3 mb-10">
            <EditorialRule />
            <span className="eyebrow">More from the practice</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((article, i) => (
              <Reveal
                key={article.title}
                delay={i * 0.05}
                className="group block"
              >
                <article className="h-full bg-white border border-gold-500/10 rounded-2xl p-7 transition-all duration-300 ease-editorial hover:border-gold-500/25 hover:shadow-md hover:-translate-y-1 cursor-pointer">
                  <div className="text-[11px] font-semibold uppercase tracking-[1.5px] text-gold-700 mb-4">
                    {article.category}
                  </div>
                  <h3 className="font-display font-medium text-[20px] lg:text-[22px] text-navy-900 leading-[1.2] tracking-tight text-balance group-hover:text-gold-700 transition-colors duration-300">
                    {article.title}
                  </h3>
                  <p className="mt-4 text-[14.5px] leading-[1.7] text-slate-soft line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-6 pt-5 border-t border-gold-500/10 flex items-center justify-between text-[12.5px] text-slate-soft">
                    <span>{formatDate(article.date)}</span>
                    <span>{article.readTime}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
