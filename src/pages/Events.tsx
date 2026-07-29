import { SiteLayout, PageHero } from "../components/site/SiteLayout";
import magazineCover from "../assets/vidya-darpan.jpeg"; 
import { useState } from "react";

const themes = [
  "Techno-legal Challenges of Secure Data Privacy & Cyber Regulations",
  "AI Enabled Digital Media & Digital Archives",
  "Alternative Medicine for Chronic Disease Management",
  "Sports Medicine & Sports Psychology",
  "Intellectual Property Rights & Innovation",
  "Medicinal & Herbal Plants in Health Science",
  "Social Media & Hindi Language Evolution",
  "HR Analytics & Employee Productivity",
  "Blockchain & Secure Data Sharing",
  "Smart Health Monitoring using AI & IoT",
  "Laser Technology in Dental & Skin Treatment",
  "Telemedicine & Digital Health Systems",
  "Smart FinTech Innovations",
  "Microbiomes & Chronic Disease Prevention",
  "Global Warming & Green Environment",
];

export default function Events() {
  const [showAllThemes, setShowAllThemes] = useState(false);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Media"
        title="Recent Events"
        subtitle="Explore the latest events, workshops, publications and outreach programs organized by ISSER."
      />

      <section className="container-page py-16">

        <div className="overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-elevated)] ring-1 ring-border">

          <div className="grid lg:grid-cols-[42%_58%]">


            <div className="bg-muted">
              <img
                src={magazineCover}
                alt="Vidya Darpan Magazine"
                className="w-full h-full max-h-[850px] object-contain rounded-2xl shadow-xl"
              />
            </div>


            <div className="p-6 lg:p-8">

              <span className="inline-flex rounded-full bg-brand-orange/10 px-4 py-1 text-sm font-semibold text-brand-orange">
                Featured Event
              </span>

              <h2 className="mt-5 text-3xl lg:text-4xl font-display font-extrabold">
                VIDYA DARPAN – ISSER BARTA
              </h2>

              <p className="mt-2 text-muted-foreground">
                Year 01 • Number 01 • October – December 2025
              </p>

              <p className="mt-5 text-base leading-7 text-muted-foreground">
                ISSER invites academicians, researchers, scientists,
                faculty members and professionals to submit unpublished
                research articles to the peer-reviewed international
                multidisciplinary journal and magazine
                <strong> "VIDYA DARPAN"</strong>.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">

                <div className="rounded-xl border px-4 py-3 text-sm">
                  🌍 Global Archives
                </div>

                <div className="rounded-xl border px-4 py-3 text-sm">
                  🎓 NAAC & API Benefits
                </div>

                <div className="rounded-xl border px-4 py-3 text-sm">
                  📜 Author Certificate
                </div>

                <div className="rounded-xl border px-4 py-3 text-sm">
                  ⚡ Fast Publication
                </div>

                <div className="rounded-xl border px-4 py-3 text-sm">
                  📚 Peer Reviewed
                </div>

                <div className="rounded-xl border px-4 py-3 text-sm ">
                  🌐 International Distribution
                </div>

              </div>

              <a
                href="https://legal.eraworld.org.in/Journals"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full bg-[image:var(--gradient-warm)] px-7 py-3 text-white font-semibold hover:brightness-110 transition"
              >
                Register Now
              </a>

              <div className="mt-8 border-t pt-6">

                <h3 className="text-2xl font-display font-bold">
                  Research Themes
                </h3>

                <p className="text-muted-foreground mt-2">
                  Ongoing publication themes for the current edition.
                </p>

                <div className="mt-6 grid md:grid-cols-2 gap-3">

                  {(showAllThemes ? themes : themes.slice(0, 6)).map((theme) => (
                    <div
                      key={theme}
                      className="rounded-lg border border-border px-3 py-2.5 text-sm leading-5  hover:bg-muted transition"
                    >
                      {theme}
                    </div>
                  ))}

                </div>
                <button
                  onClick={() => setShowAllThemes(!showAllThemes)}
                  className="mt-6 text-brand-blue font-semibold hover:underline"
                >
                  {showAllThemes ? "Show Less" : "View All Research Themes"}
                </button>
              </div>

            </div>

          </div>

        </div>



      </section>
    </SiteLayout>
  );
}