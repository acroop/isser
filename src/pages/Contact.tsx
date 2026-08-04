
import { useState } from "react";
import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";



const FAQS = [
  { q: "How are my donations used?", a: "Every rupee is allocated to verified programs — education, nutrition, healthcare, legal aid. We publish impact reports quarterly." },
  { q: "Will I receive a tax receipt?", a: "Yes. ISSER is registered under Section 80G and you'll receive an exemption certificate by email after donating." },
  { q: "How does child sponsorship work?", a: "Your monthly pledge funds school fees, learning materials, meals and mentorship for one identified child throughout the year." },
  { q: "How do I become a member?", a: "Visit our Membership page and submit the online application. Our team reviews and contacts you within 48 hours." },
  { q: "Can I volunteer?", a: "Absolutely. Submit the Volunteer Registration form under Forms — we match you to programs near you based on your skills and time." },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="We'd love to hear from you." subtitle="Whether you want to partner, donate, volunteer or just say hello — reach out." />

      <section className="container-page py-16 grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <div className="space-y-4">
          <Info icon={MapPin} title="Address" body="Sayak Bhavan, Saharpur (Vidyasagar Lane), P.O: Jugberia, Kolkata-700110 " />
          <Info icon={Phone} title="Phone" body="+91 98045 75365" />
          <Info icon={Mail} title="Email" body="isserkolkata@gmail.com," />
          <a href="https://wa.me/919804575365" className="flex items-center gap-3 rounded-2xl bg-brand-green text-white p-5 hover:brightness-110 transition">
            <MessageCircle className="h-6 w-6" />
            <div>
              <div className="font-bold">WhatsApp Us</div>
              <div className="text-sm text-white/85">Quick replies, weekdays 10am–6pm</div>
            </div>
          </a>
          <div className="rounded-2xl overflow-hidden ring-1 ring-border aspect-[4/3]">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3029.765569719401!2d88.43583268735794!3d22.69778398040247!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89ed6cdff8c29%3A0xdc9aa1565aab6165!2sVidyasagar%20Ln%2C%20Talbanda%2C%20West%20Bengal%20700110!5e0!3m2!1sen!2sin!4v1785831284798!5m2!1sen!2sin" width="600" height="450" className="border:0;"loading="lazy" />
          </div>
        </div>

        <div className="rounded-3xl bg-card ring-1 ring-border p-7 md:p-10 shadow-[var(--shadow-soft)]">
          <h2 className="font-display font-extrabold text-2xl">Send us a message</h2>
          {sent ? (
            <div className="mt-6 rounded-xl bg-brand-green-soft p-5 text-sm">Thanks! We'll respond within 24 hours.</div>
          ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 grid sm:grid-cols-2 gap-4">
            <F label="Name" required />
            <F label="Email" type="email" required />
            <F label="Phone" type="tel" />
            <F label="Subject" />
            <label className="sm:col-span-2 block">
              <span className="text-xs font-semibold text-foreground/80">Message *</span>
              <textarea required rows={5} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </label>
            <button className="sm:col-span-2 rounded-full bg-[image:var(--gradient-warm)] text-white px-6 py-3 text-sm font-semibold hover:brightness-110">Send Message</button>
          </form>
          )}
        </div>
      </section>

      <section className="container-page pb-20">
        <h2 className="font-display font-extrabold text-3xl">Frequently Asked Questions</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-card ring-1 ring-border p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer flex items-center justify-between font-semibold text-foreground">
                {f.q}
                <span className="ml-4 text-brand-orange group-open:rotate-45 transition">＋</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function Info({ icon: Icon, title, body }: { icon: typeof MapPin; title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-card ring-1 ring-border p-5 flex gap-3">
      <span className="h-10 w-10 rounded-xl bg-brand-blue-soft grid place-items-center"><Icon className="h-5 w-5 text-brand-blue" /></span>
      <div>
        <div className="font-bold text-foreground">{title}</div>
        <p className="text-sm text-muted-foreground mt-0.5">{body}</p>
      </div>
    </div>
  );
}
function F({ label, type = "text", required }: { label: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-foreground/80">{label}{required && " *"}</span>
      <input type={type} required={required} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
    </label>
  );
}
