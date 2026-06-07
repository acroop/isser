import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-[image:var(--gradient-cool)] text-white">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_30%,white,transparent_40%),radial-gradient(circle_at_80%_60%,white,transparent_35%)]" />
      <div className="container-page relative py-20 md:py-28">
        {eyebrow && <p className="text-xs uppercase tracking-[0.2em] font-semibold text-white/80">{eyebrow}</p>}
        <h1 className="mt-3 font-display font-extrabold text-4xl md:text-5xl max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-4 text-lg text-white/85 max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
