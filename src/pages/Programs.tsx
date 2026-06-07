
import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";
import { GraduationCap, Stethoscope, Scale, HandHeart, BookOpen, Briefcase } from "lucide-react";



const WINGS: { icon: typeof GraduationCap; name: string; color: "blue"|"green"|"orange"; items: string[] }[] = [
  { icon: GraduationCap, name: "Education Wing", color: "blue", items: ["Free School","Computer Training","Competitive Exam Support","Educational Publications"] },
  { icon: Stethoscope, name: "Health Wing", color: "green", items: ["Medical Camps","Eye Camps","Dental Camps","Awareness Programs"] },
  { icon: Scale, name: "Legal Services Wing", color: "orange", items: ["Free Legal Consultation","Legal Awareness Programs","Educational Rights Support","Healthcare Rights Support"] },
  { icon: HandHeart, name: "Charity Wing", color: "blue", items: ["Feed a Child","Support Education","Community Welfare","Emergency Relief"] },
  { icon: BookOpen, name: "Research & Publications", color: "green", items: ["Journals","Magazines","Research Publications","Conferences"] },
  { icon: Briefcase, name: "Skill Development", color: "orange", items: ["Vocational Training","Digital Literacy","Career Development","Employment Readiness"] },
];

export default function Programs() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Programs & Departments" title="Six wings, one mission." subtitle="Every program is built around community-led design and measurable impact." />
      <section className="container-page py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {WINGS.map((w) => {
          const bg = w.color === "blue" ? "bg-brand-blue-soft" : w.color === "green" ? "bg-brand-green-soft" : "bg-brand-orange-soft";
          const fg = w.color === "blue" ? "text-brand-blue" : w.color === "green" ? "text-brand-green" : "text-brand-orange";
          return (
            <article key={w.name} className="rounded-3xl bg-card ring-1 ring-border p-7 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition">
              <div className={`h-14 w-14 rounded-2xl ${bg} grid place-items-center`}><w.icon className={`h-7 w-7 ${fg}`} /></div>
              <h3 className="mt-5 font-display font-bold text-xl">{w.name}</h3>
              <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                {w.items.map((it) => <li key={it} className="flex gap-2"><span className={`mt-1.5 h-1.5 w-1.5 rounded-full ${fg.replace("text-","bg-")}`} /> {it}</li>)}
              </ul>
            </article>
          );
        })}
      </section>
    </SiteLayout>
  );
}
