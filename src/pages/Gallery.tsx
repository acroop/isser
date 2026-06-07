
import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";
import children1 from "../assets/children1.jpg";
import children2 from "../assets/children2.jpg";
import children3 from "../assets/children3.jpg";



const IMAGES = [children1, children2, children3, children1, children3, children2, children1, children2];
const CATS = ["All","Education","Community Events","Healthcare","Computer Training","Charity","Celebrations"];

export default  function Gallery() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Gallery" title="Moments that move us." subtitle="A glimpse into the lives we touch and the communities we serve." />
      <section className="container-page py-12">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c, i) => (
            <button key={c} className={`rounded-full px-4 py-2 text-xs font-semibold ${i===0 ? "bg-foreground text-background" : "bg-muted text-foreground/70 hover:bg-muted/70"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {IMAGES.map((src, i) => (
            <img key={i} src={src} alt={`Gallery ${i+1}`} loading="lazy" className="mb-4 w-full rounded-2xl shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition break-inside-avoid" />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
