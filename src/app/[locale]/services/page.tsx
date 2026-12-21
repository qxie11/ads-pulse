import { notFound } from "next/navigation";
import { Services } from "@/components/Services";
import { ContactSection } from "@/components/ContactSection";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export default async function ServicesPage({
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
            {dict.nav.services}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {dict.pages.servicesTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            {dict.pages.servicesSubtitle}
          </p>
        </div>
      </section>
      <Services dict={dict} />
      <ContactSection dict={dict} />
    </>
  );
}
