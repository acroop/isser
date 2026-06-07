
import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";
import { FileText, ArrowRight } from "lucide-react";



const GROUPS = [
  { title: "Membership Forms", items: ["Student Membership","Individual Membership","Life Membership","Institutional Membership"] },
  { title: "Get Involved", items: ["Volunteer Registration","Event Participation","Workshop Registration","Seminar Registration"] },
  { title: "Programs", items: ["Health Camp Registration","Scholarship Application","Child Sponsorship Application","Donation Pledge Form"] },
  { title: "General", items: ["Contact Form","Partnership Enquiry","Media & Press"] },
];

export default function Forms() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Forms Center" title="Forms & Applications" subtitle="One place for every application you'll need — quick, simple and secure." />
      <section className="container-page py-16 grid md:grid-cols-2 gap-6">
        {GROUPS.map((g) => (
          <div key={g.title} className="rounded-3xl bg-card ring-1 ring-border p-7 shadow-[var(--shadow-soft)]">
            <h3 className="font-display font-bold text-lg">{g.title}</h3>
            <ul className="mt-5 divide-y divide-border">
              {g.items.map((it) => (
                <li key={it}>
                  <a href="#" className="group flex items-center justify-between py-3 text-sm hover:text-brand-blue transition">
                    <span className="flex items-center gap-3">
                      <span className="h-9 w-9 rounded-lg bg-brand-blue-soft grid place-items-center"><FileText className="h-4 w-4 text-brand-blue" /></span>
                      {it}
                    </span>
                    <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </SiteLayout>
  );
}
