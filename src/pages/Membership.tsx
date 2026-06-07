
import { useState } from "react";
import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";
import { CheckCircle2 } from "lucide-react";



const TIERS: { name: string; price: string; color: "blue"|"green"|"orange"; perks: string[] }[] = [
  { name: "Student Member", price: "₹200 / year", color: "blue", perks: ["Newsletter & journals","Workshop access","Volunteer opportunities"] },
  { name: "Individual Member", price: "₹1,000 / year", color: "green", perks: ["All student benefits","Conference invites","Voting rights"] },
  { name: "Life Member", price: "₹10,000 once", color: "orange", perks: ["Lifetime membership","Recognition certificate","Priority event access"] },
  { name: "Institutional Member", price: "₹25,000 / year", color: "blue", perks: ["Partnership opportunities","Branded collaboration","CSR engagement"] },
];

export default function Membership() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero eyebrow="Membership" title="Become a Member Today" subtitle="Network with educators, doctors, lawyers, students and changemakers driving real outcomes on the ground." />
      <section className="container-page py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {TIERS.map((t) => {
          const bg = t.color === "blue" ? "bg-brand-blue-soft" : t.color === "green" ? "bg-brand-green-soft" : "bg-brand-orange-soft";
          return (
            <div key={t.name} className={`rounded-3xl ${bg} p-7 flex flex-col`}>
              <h3 className="font-display font-bold text-lg">{t.name}</h3>
              <div className="mt-2 font-display font-extrabold text-2xl">{t.price}</div>
              <ul className="mt-5 space-y-2 text-sm flex-1">
                {t.perks.map((p) => <li key={p} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-brand-green mt-0.5" /> {p}</li>)}
              </ul>
            </div>
          );
        })}
      </section>

      <section className="container-page pb-20">
        <div className="rounded-3xl bg-card ring-1 ring-border p-8 md:p-10 max-w-3xl mx-auto shadow-[var(--shadow-soft)]">
          <h2 className="font-display font-extrabold text-2xl">Membership Application</h2>
          <p className="text-sm text-muted-foreground mt-1">Fill the form below — our team will get in touch within 48 hours.</p>
          {sent ? (
            <div className="mt-6 rounded-xl bg-brand-green-soft p-5 text-sm text-foreground">Thank you! Your application has been received.</div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 grid sm:grid-cols-2 gap-4">
              <Field label="Full Name" required />
              <Field label="Email" type="email" required />
              <Field label="Phone" type="tel" required />
              <SelectField label="Membership Type" options={TIERS.map((t) => t.name)} />
              <Field label="City / State" className="sm:col-span-2" />
              <TextArea label="Why do you want to join?" className="sm:col-span-2" />
              <button className="sm:col-span-2 rounded-full bg-[image:var(--gradient-warm)] text-white px-6 py-3 text-sm font-semibold hover:brightness-110">Submit Application</button>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, type = "text", required, className = "" }: { label: string; type?: string; required?: boolean; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-semibold text-foreground/80">{label}{required && " *"}</span>
      <input type={type} required={required} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
    </label>
  );
}
function TextArea({ label, className = "" }: { label: string; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-semibold text-foreground/80">{label}</span>
      <textarea rows={4} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
    </label>
  );
}
function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-foreground/80">{label}</span>
      <select className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
