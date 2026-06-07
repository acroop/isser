
import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";
import { CheckCircle2 } from "lucide-react";
import children3 from "../assets/children3.jpg";

export default function About() {
  return (
    <SiteLayout>
      <PageHero eyebrow="About ISSER" title="Building a society where every life has dignity." subtitle="The International Society for Skill Education and Research is a grassroots social welfare organization working at the intersection of education, healthcare and human rights." />
      <section className="container-page py-16 grid lg:grid-cols-2 gap-12 items-start">
        <img src={children3} alt="ISSER community" className="rounded-3xl shadow-[var(--shadow-elevated)] aspect-[4/3] object-cover w-full" />
        <div>
          <h2 className="font-display font-extrabold text-3xl">Who We Are</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">ISSER International is dedicated to education for all, healthcare access, child welfare, skill development, women's empowerment, legal awareness, research, and community development. We work directly with underserved villages, schools and families to bring lasting change.</p>
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {["Education for all","Healthcare access","Child welfare","Skill development","Women's empowerment","Legal awareness","Research & publications","Community development"].map((p) => (
              <div key={p} className="flex items-center gap-2 text-sm text-foreground/85"><CheckCircle2 className="h-4 w-4 text-brand-green" /> {p}</div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-muted/40 py-16">
        <div className="container-page grid md:grid-cols-2 gap-6">
          <Card title="Mission" body="To empower underprivileged communities through education, health services, social welfare and sustainable development." color="blue" />
          <Card title="Vision" body="A society where every individual has equal access to education, healthcare, dignity and opportunities." color="green" />
        </div>
      </section>
      <section className="container-page py-16">
        <h2 className="font-display font-extrabold text-3xl">Core Values</h2>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
          {["Compassion","Service","Equality","Integrity","Education","Empowerment"].map((v) => (
            <div key={v} className="rounded-2xl bg-card ring-1 ring-border p-6 text-center shadow-[var(--shadow-soft)]">
              <div className="font-display font-bold text-lg">{v}</div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function Card({ title, body, color }: { title: string; body: string; color: "blue"|"green" }) {
  const bg = color === "blue" ? "bg-brand-blue-soft" : "bg-brand-green-soft";
  return (
    <div className={`rounded-3xl ${bg} p-8`}>
      <h3 className="font-display font-extrabold text-2xl">{title}</h3>
      <p className="mt-3 text-foreground/85">{body}</p>
    </div>
  );
}
