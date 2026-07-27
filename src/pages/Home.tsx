import {  Link } from "react-router";
import { motion } from "framer-motion";
import {
  Heart, Users, GraduationCap, Stethoscope, Scale, Sparkles, BookOpen,
  HandHeart, Baby, UserPlus, ArrowRight, Quote, ShieldCheck, Phone, Award
} from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout.tsx";
import children1 from "../assets/children1.jpg";
import children2 from "../assets/children2.jpg";
import children3 from "../assets/children3.jpg";
import News from "../components/home/News.tsx";



const STATS = [
  { value: "12,500+", label: "Children Supported", icon: Baby },
  { value: "120+", label: "Communities Reached", icon: Users },
  { value: "850+", label: "Volunteers", icon: HandHeart },
  { value: "45+", label: "Educational Programs", icon: BookOpen },
  { value: "180+", label: "Healthcare Camps", icon: Stethoscope },
  { value: "17+", label: "Years of Service", icon: Award },
];

const IMPACT: { icon: typeof Heart; color: "blue"|"green"|"orange"; title: string; points: string[] }[] = [
  { icon: GraduationCap, color: "blue", title: "Education", points: ["Free learning centers","Primary education support","Computer education","Scholarships & exam guidance"] },
  { icon: Stethoscope, color: "green", title: "Healthcare", points: ["Medical camps","Eye & dental camps","Cancer awareness","Health awareness drives"] },
  { icon: Baby, color: "orange", title: "Child Welfare", points: ["Education support","Nutrition initiatives","Child protection","School enrollment drives"] },
  { icon: Sparkles, color: "blue", title: "Women Empowerment", points: ["Skill development","Legal awareness","Self-help initiatives"] },
  { icon: HandHeart, color: "green", title: "Elderly Care", points: ["Old age home initiatives","Food support","Healthcare support"] },
  { icon: Heart, color: "orange", title: "Orphan Support", points: ["Shelter","Education","Nutrition","Emotional support"] },
];

const CAUSES = [
  { title: "Sponsor a Child", img: children1, desc: "Provide a year of education, learning materials and mentorship for one child.", amount: "₹1,200/mo" },
  { title: "Feed a Child", img: children3, desc: "Daily nutritious meals to fuel learning and healthy growth.", amount: "₹600/mo" },
  { title: "Orphan Care", img: children2, desc: "Shelter, education and emotional care for children without family support.", amount: "₹2,500/mo" },
];

const TESTIMONIALS = [
  { quote: "ISSER's learning center gave my daughter a future I could never have imagined. She now dreams of becoming a teacher.", name: "Sumitra Das", role: "Parent, Habra" },
  { quote: "Volunteering with ISSER taught me what real change looks like — one child, one family, one village at a time.", name: "Rahul Mondal", role: "Volunteer" },
  { quote: "The free medical camp in our village was the first time my mother saw a doctor in years.", name: "Anjali Roy", role: "Community Member" },
];

export default function Home() {
  return (
    <SiteLayout>
      
      {/* HERO */}
      {/* <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={children1} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
        </div>
        <div className="container-page relative py-24 md:py-36 text-white">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ring-1 ring-white/25">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" /> ISSER Since 2008
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="mt-5 font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-4xl">
            Transforming Lives Through <span className="text-brand-orange">Education</span>,{" "}
            <span className="text-[oklch(0.85_0.15_155)]">Healthcare</span> and Social Empowerment
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="mt-5 max-w-2xl text-base md:text-lg text-white/90">
            ISSER International works to ensure that every child, woman, elderly person and marginalized
            community receives access to education, healthcare, nutrition, legal support and opportunities
            for a better future.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3">
            <Link to="/donate" className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-warm)] px-7 py-3.5 text-sm font-semibold shadow-[var(--shadow-elevated)] hover:brightness-110 transition">
              <Heart className="h-4 w-4 fill-white" /> Donate Now
            </Link>
            <Link to="/membership" className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-7 py-3.5 text-sm font-semibold hover:bg-white/90 transition">
              <UserPlus className="h-4 w-4" /> Become a Member
            </Link>
            <Link to="/forms" className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/30 backdrop-blur px-7 py-3.5 text-sm font-semibold hover:bg-white/20 transition">
              <HandHeart className="h-4 w-4" /> Volunteer With Us
            </Link>
          </motion.div>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/80">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-orange" /> 80G Tax Benefits</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-orange" /> 100% Transparent</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-orange" /> Registered NGO</span>
          </div>
        </div>
      </section> */}

      {/* STATS */}
      {/* <section className="container-page -mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 bg-card rounded-2xl shadow-[var(--shadow-elevated)] p-4 sm:p-6 ring-1 ring-border">
          {STATS.map((s) => (
            <div key={s.label} className="text-center px-2 py-3">
              <s.icon className="h-6 w-6 mx-auto text-brand-blue" />
              <div className="mt-2 font-display font-extrabold text-2xl text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section> */}

      {/* HERO + NEWS */}
<section className="relative overflow-hidden">

  <div className="container-page py-8">
    <div className="grid lg:grid-cols-10 gap-6 items-start">

      {/* LEFT (70%) */}
      <div className="lg:col-span-7">

        {/* HERO */}
        <div className="relative overflow-hidden rounded-3xl">

          <div className="absolute inset-0">
            <img
              src={children1}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
          </div>

          <div className="relative py-24 px-8 md:px-12 text-white">

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ring-1 ring-white/25"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
              ISSER Since 2008
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-5 font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.05]"
            >
              Transforming Lives Through{" "}
              <span className="text-brand-orange">Education</span>,{" "}
              <span className="text-[oklch(0.85_0.15_155)]">
                Healthcare
              </span>{" "}
              and Social Empowerment
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-5 max-w-2xl text-base md:text-lg text-white/90"
            >
              ISSER International works to ensure that every child,
              woman, elderly person and marginalized community
              receives access to education, healthcare, nutrition,
              legal support and opportunities for a better future.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-warm)] px-7 py-3.5 text-sm font-semibold shadow-[var(--shadow-elevated)] hover:brightness-110 transition"
              >
                <Heart className="h-4 w-4 fill-white" />
                Donate Now
              </Link>

              <Link
                to="/membership"
                className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-7 py-3.5 text-sm font-semibold hover:bg-white/90 transition"
              >
                <UserPlus className="h-4 w-4" />
                Become a Member
              </Link>

              <Link
                to="/forms"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/30 backdrop-blur px-7 py-3.5 text-sm font-semibold hover:bg-white/20 transition"
              >
                <HandHeart className="h-4 w-4" />
                Volunteer With Us
              </Link>
            </motion.div>

            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/80">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-orange" />
                80G Tax Benefits
              </span>

              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-orange" />
                100% Transparent
              </span>

              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-orange" />
                Registered NGO
              </span>
            </div>

          </div>
        </div>

        {/* STATS */}

        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 bg-card rounded-2xl shadow-[var(--shadow-elevated)] p-4 sm:p-6 ring-1 ring-border">

          {STATS.map((s) => (
            <div key={s.label} className="text-center px-2 py-3">

              <s.icon className="h-6 w-6 mx-auto text-brand-blue" />

              <div className="mt-2 font-display font-extrabold text-2xl text-foreground">
                {s.value}
              </div>

              <div className="text-xs text-muted-foreground mt-1">
                {s.label}
              </div>

            </div>
          ))}

        </div>

      </div>

      {/* RIGHT (30%) */}

      <div className="lg:col-span-3">
        <News />
      </div>

    </div>
  </div>

</section>


      {/* ABOUT */}
      <section id="about" className="container-page py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img src={children2} alt="Children at ISSER learning center" className="rounded-3xl object-cover aspect-[4/3] w-full shadow-[var(--shadow-elevated)]" />
          <div className="absolute -bottom-6 -right-4 md:-right-8 bg-card rounded-2xl shadow-[var(--shadow-elevated)] p-5 ring-1 ring-border max-w-xs">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-brand-orange-soft grid place-items-center"><Heart className="h-6 w-6 text-brand-orange" /></div>
              <div>
                <div className="font-bold text-foreground">Every Child Matters</div>
                <div className="text-xs text-muted-foreground">Education for all, no exceptions.</div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">Who We Are</p>
          <h2 className="mt-3 font-display font-extrabold text-3xl md:text-4xl text-foreground">A movement for an equal, educated and dignified society.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            ISSER International (International Society for Skill Education and Research) is a social welfare
            organization committed to uplifting underprivileged communities through holistic programs in
            education, health and empowerment.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-5">
            <ValueCard color="blue" title="Our Mission" text="Empower underprivileged communities through education, health services and sustainable development." />
            <ValueCard color="green" title="Our Vision" text="A society where every individual has equal access to education, healthcare, dignity and opportunity." />
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Compassion","Service","Equality","Integrity","Education","Empowerment"].map((v) => (
              <span key={v} className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-foreground/80">{v}</span>
            ))}
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:gap-2.5 transition-all">
            Read our full story <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* IMPACT */}
      <section className="bg-muted/40 py-20 md:py-28">
        <div className="container-page">
          <SectionHeader eyebrow="Our Impact" title="Six pillars of change" subtitle="Touching lives where it matters most — from the classroom to the clinic." />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {IMPACT.map((it) => <ImpactCard key={it.title} {...it} />)}
          </div>
        </div>
      </section>

      {/* CAUSES */}
      <section className="container-page py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <SectionHeader eyebrow="Causes to Support" title="Your kindness, their tomorrow" subtitle="Pick a cause that moves you — every contribution is fully tracked and reported." />
          <Link to="/causes" className="text-sm font-semibold text-brand-blue inline-flex items-center gap-1.5">View all causes <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {CAUSES.map((c) => (
            <article key={c.title} className="group overflow-hidden rounded-3xl bg-card ring-1 ring-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition">
              <div className="relative aspect-[5/4] overflow-hidden">
                <img src={c.img} alt={c.title} className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 text-foreground text-xs font-bold px-3 py-1">{c.amount}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-lg text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                <Link to="/donate" className="mt-5 inline-flex w-full justify-center items-center gap-2 rounded-full bg-[image:var(--gradient-warm)] text-white px-5 py-3 text-sm font-semibold hover:brightness-110 transition">
                  <Heart className="h-4 w-4 fill-white" /> Donate
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-cool)] text-white p-8 md:p-14">
          <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-brand-orange/30 blur-3xl" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <h3 className="font-display font-extrabold text-2xl md:text-4xl max-w-2xl">Become a member. Multiply the impact.</h3>
              <p className="mt-3 text-white/85 max-w-xl">Join a growing community of educators, doctors, students and changemakers driving real outcomes on the ground.</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link to="/membership" className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-6 py-3 text-sm font-semibold">Become a Member</Link>
              <Link to="/forms" className="inline-flex items-center gap-2 rounded-full ring-1 ring-white/50 bg-white/10 px-6 py-3 text-sm font-semibold">Volunteer</Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-page py-20 md:py-28">
        <SectionHeader eyebrow="Voices of Change" title="Stories from the heart" />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="rounded-3xl bg-card ring-1 ring-border p-7 shadow-[var(--shadow-soft)]">
              <Quote className="h-7 w-7 text-brand-orange" />
              <blockquote className="mt-4 text-foreground/90 leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-5 text-sm">
                <div className="font-semibold text-foreground">{t.name}</div>
                <div className="text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="container-page pb-20">
        <div className="rounded-3xl bg-card ring-1 ring-border p-8 md:p-12 grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">Get in touch</p>
            <h3 className="mt-2 font-display font-extrabold text-2xl md:text-3xl">Have a question or want to partner with us?</h3>
            <p className="mt-2 text-muted-foreground">Our team usually responds within 24 hours.</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/contact" className="inline-flex justify-center items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-semibold">
              <Phone className="h-4 w-4" /> Contact Us
            </Link>
            <Link to="/donate" className="inline-flex justify-center items-center gap-2 rounded-full bg-[image:var(--gradient-warm)] text-white px-6 py-3 text-sm font-semibold">
              <Heart className="h-4 w-4 fill-white" /> Donate Now
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">{eyebrow}</p>
      <h2 className="mt-2 font-display font-extrabold text-3xl md:text-4xl text-foreground">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function ValueCard({ color, title, text }: { color: "blue"|"green"|"orange"; title: string; text: string }) {
  const bg = color === "blue" ? "bg-brand-blue-soft" : color === "green" ? "bg-brand-green-soft" : "bg-brand-orange-soft";
  const fg = color === "blue" ? "text-brand-blue" : color === "green" ? "text-brand-green" : "text-brand-orange";
  return (
    <div className={`rounded-2xl ${bg} p-5`}>
      <div className={`text-xs font-bold uppercase tracking-wider ${fg}`}>{title}</div>
      <p className="mt-2 text-sm text-foreground/85 leading-relaxed">{text}</p>
    </div>
  );
}

function ImpactCard({ icon: Icon, color, title, points }: { icon: typeof Heart; color: "blue"|"green"|"orange"; title: string; points: string[] }) {
  const bg = color === "blue" ? "bg-brand-blue-soft" : color === "green" ? "bg-brand-green-soft" : "bg-brand-orange-soft";
  const fg = color === "blue" ? "text-brand-blue" : color === "green" ? "text-brand-green" : "text-brand-orange";
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
      className="rounded-3xl bg-card ring-1 ring-border p-7 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition">
      <div className={`h-14 w-14 rounded-2xl ${bg} grid place-items-center`}>
        <Icon className={`h-7 w-7 ${fg}`} />
      </div>
      <h3 className="mt-5 font-display font-bold text-xl text-foreground">{title}</h3>
      <ul className="mt-4 space-y-2">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2 text-sm text-foreground/80">
            <span className={`mt-1.5 h-1.5 w-1.5 rounded-full ${fg.replace("text-","bg-")}`} /> {p}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// keep tree-shake happy for unused icons
void Scale; void BookOpen;
