import { Link } from "react-router";
import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";
import { Heart } from "lucide-react";
import children1 from "../assets/children1.jpg";
import children2 from "../assets/children2.jpg";
import children3 from "../assets/children3.jpg";


const CAUSES = [
  { title: "Sponsor a Child", img: children1, desc: "Provide education and learning materials for a year." },
  { title: "Feed a Child", img: children3, desc: "Support nutrition and healthy growth with daily meals." },
  { title: "Support an Elderly Person", img: children2, desc: "Food, healthcare and dignity for the elderly." },
  { title: "Orphan Care Support", img: children1, desc: "Education and shelter assistance for orphans." },
  { title: "Medical Assistance Fund", img: children3, desc: "Healthcare support for needy families." },
  { title: "Legal Aid Fund", img: children2, desc: "Support legal rights and advocacy for the underserved." },
];

export default function Causes() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Causes" title="Choose your cause." subtitle="Every donation goes directly to verified program work — transparent, tracked and reported." />
      <section className="container-page py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CAUSES.map((c) => (
          <article key={c.title} className="overflow-hidden rounded-3xl bg-card ring-1 ring-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition">
            <img src={c.img} alt={c.title} className="aspect-[5/4] w-full object-cover" />
            <div className="p-6">
              <h3 className="font-display font-bold text-lg">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              <Link to="/donate" className="mt-5 inline-flex w-full justify-center items-center gap-2 rounded-full bg-[image:var(--gradient-warm)] text-white px-5 py-3 text-sm font-semibold">
                <Heart className="h-4 w-4 fill-white" /> Donate
              </Link>
            </div>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
