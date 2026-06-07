
import { useState } from "react";
import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";
import { Heart, ShieldCheck, FileBadge, Receipt } from "lucide-react";



const AMOUNTS = [500, 1000, 2500, 5000, 10000];
const CAUSES = ["Child Education","Nutrition Support","Elderly Care","Orphan Support","Medical Aid","Legal Aid","Where Most Needed"];

export default function Donate() {
  const [freq, setFreq] = useState<"once"|"monthly">("monthly");
  const [amount, setAmount] = useState(1000);
  const [cause, setCause] = useState(CAUSES[0]);
  const [done, setDone] = useState(false);

  return (
    <SiteLayout>
      <PageHero eyebrow="Donate" title="Your generosity, their future." subtitle="100% of every donation funds ISSER programs. Receive an 80G tax exemption certificate." />

      <section className="container-page py-12 grid lg:grid-cols-[1.2fr_1fr] gap-8">
        <div className="rounded-3xl bg-card ring-1 ring-border p-7 md:p-10 shadow-[var(--shadow-soft)]">
          {done ? (
            <div className="text-center py-10">
              <Heart className="h-12 w-12 text-brand-orange mx-auto fill-brand-orange" />
              <h2 className="mt-4 font-display font-extrabold text-3xl">Thank you!</h2>
              <p className="mt-2 text-muted-foreground">Your pledge of ₹{amount.toLocaleString("en-IN")} {freq === "monthly" ? "per month" : ""} towards {cause} has been received. Our team will reach out shortly.</p>
            </div>
          ) : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
            <h2 className="font-display font-extrabold text-2xl">Make a difference today</h2>

            <div className="mt-6 inline-flex rounded-full bg-muted p-1">
              {(["once","monthly"] as const).map((f) => (
                <button key={f} type="button" onClick={() => setFreq(f)}
                  className={`px-5 py-2 text-sm font-semibold rounded-full transition ${freq===f ? "bg-background shadow text-foreground" : "text-foreground/60"}`}>
                  {f === "once" ? "One-time" : "Monthly"}
                </button>
              ))}
            </div>

            <div className="mt-7">
              <span className="text-xs font-semibold text-foreground/80">Choose an amount (INR)</span>
              <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 gap-2">
                {AMOUNTS.map((a) => (
                  <button key={a} type="button" onClick={() => setAmount(a)}
                    className={`rounded-lg px-3 py-3 text-sm font-bold ring-1 transition ${amount===a ? "ring-brand-blue bg-brand-blue-soft text-brand-blue" : "ring-border bg-background hover:bg-muted"}`}>
                    ₹{a.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
              <input type="number" min={100} value={amount} onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
            </div>

            <div className="mt-6">
              <span className="text-xs font-semibold text-foreground/80">Direct your donation to</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {CAUSES.map((c) => (
                  <button type="button" key={c} onClick={() => setCause(c)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${cause===c ? "bg-foreground text-background" : "bg-muted text-foreground/70 hover:bg-muted/70"}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <Field label="Full Name" required />
              <Field label="Email" type="email" required />
              <Field label="Phone" type="tel" required />
              <Field label="PAN (for 80G receipt)" />
            </div>

            <div className="mt-6">
              <span className="text-xs font-semibold text-foreground/80">Payment Method</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {["Razorpay","UPI","Bank Transfer"].map((m) => (
                  <div key={m} className="rounded-lg ring-1 ring-border bg-background px-3 py-3 text-center text-sm font-semibold text-foreground/80">{m}</div>
                ))}
              </div>
            </div>

            <button className="mt-7 w-full rounded-full bg-[image:var(--gradient-warm)] text-white px-6 py-3.5 text-sm font-semibold hover:brightness-110 flex items-center justify-center gap-2">
              <Heart className="h-4 w-4 fill-white" /> Donate ₹{amount.toLocaleString("en-IN")} {freq === "monthly" ? "/month" : ""}
            </button>
          </form>
          )}
        </div>

        <aside className="space-y-4">
          <Perk icon={ShieldCheck} title="100% Secure" body="Donations are processed via encrypted payment gateways." />
          <Perk icon={FileBadge} title="80G Tax Benefits" body="Avail tax exemption under Section 80G of the Income Tax Act." />
          <Perk icon={Receipt} title="Transparent Reporting" body="Get periodic impact reports showing exactly where your money went." />
          <div className="rounded-3xl bg-brand-blue-soft p-6">
            <h4 className="font-display font-bold">Other ways to give</h4>
            <p className="mt-2 text-sm text-foreground/80">Bank transfer, cheque, in-kind donations and corporate CSR partnerships are welcome.</p>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}

function Field({ label, type = "text", required }: { label: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-foreground/80">{label}{required && " *"}</span>
      <input type={type} required={required} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
    </label>
  );
}
function Perk({ icon: Icon, title, body }: { icon: typeof Heart; title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-card ring-1 ring-border p-5 flex gap-3">
      <Icon className="h-6 w-6 text-brand-green mt-0.5" />
      <div>
        <div className="font-bold text-foreground">{title}</div>
        <p className="text-sm text-muted-foreground mt-0.5">{body}</p>
      </div>
    </div>
  );
}
