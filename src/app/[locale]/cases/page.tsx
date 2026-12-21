import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export default async function CasesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <section className="border-b border-slate-200 bg-navy py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
            {dict.cases.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {dict.cases.title}
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">{dict.cases.subtitle}</p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-3">
          {dict.cases.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  {item.vertical}
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold text-navy">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 font-display text-2xl font-bold text-navy">
                {item.metric}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactSection dict={dict} />
    </>
  );
}
