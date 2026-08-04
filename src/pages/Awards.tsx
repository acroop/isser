import { SiteLayout, PageHero } from "../components/site/SiteLayout";
import {
  Award,
  Calendar,
  Trophy,
  Medal,
  Star,
  Users,
  ArrowRight,
} from "lucide-react";

import award1 from "../assets/award1.jpeg";
import award2 from "../assets/award2.jpeg";
import award3 from "../assets/award3.jpeg";
import award4 from "../assets/award4.jpeg";

const awards = [
  {
    title: "ISSER Bharat Kesari Sammaan 2026",
    date: "29 July 2026",
    recipient: "Justice Chittatosh Mookerjee",
    image: award1,
    description:
      "ISSER International proudly honoured Justice Chittatosh Mookerjee with the ISSER Bharat Kesari Sammaan 2026 for his exemplary contribution to the judiciary and public service.",
  },
  {
    title: "Global Excellence Recognition",
    date: "July 2026",
    recipient: "ISSER International",
    image: award2,
    description:
      "Recognition received during the Sri Sanatan Kriya programme acknowledging ISSER's contribution towards education and social development.",
  },
  {
    title: "Rath Yatra Cultural Recognition",
    date: "2026",
    recipient: "ISSER International",
    image: award3,
    description:
      "Book presentation and recognition ceremony celebrating cultural contribution and community engagement.",
  },
  {
    title: "Excellence Award Ceremony",
    date: "2026",
    recipient: "ISSER International",
    image: award4,
    description:
      "Recognition for outstanding contribution in education, research and humanitarian initiatives.",
  },
];

export default function Awards() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Recognition"
        title="Awards & Honours"
        subtitle="Celebrating excellence, leadership and remarkable contributions towards education, research and social welfare."
      />

      <section className="container-page py-16">       

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-14">

          <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-soft)] ring-1 ring-border text-center">
            <Award className="h-10 w-10 mx-auto text-brand-orange" />
            <h3 className="mt-3 text-3xl font-bold">15+</h3>
            <p className="text-muted-foreground text-sm mt-1">
              National Recognitions
            </p>
          </div>

          <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-soft)] ring-1 ring-border text-center">
            <Medal className="h-10 w-10 mx-auto text-brand-blue" />
            <h3 className="mt-3 text-3xl font-bold">100+</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Certificates Presented
            </p>
          </div>

          <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-soft)] ring-1 ring-border text-center">
            <Users className="h-10 w-10 mx-auto text-green-600" />
            <h3 className="mt-3 text-3xl font-bold">500+</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Distinguished Guests
            </p>
          </div>

          <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-soft)] ring-1 ring-border text-center">
            <Trophy className="h-10 w-10 mx-auto text-yellow-500" />
            <h3 className="mt-3 text-3xl font-bold">18+</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Recognition Programs
            </p>
          </div>

        </div>




        <div className="overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-elevated)] ring-1 ring-border">

          <div className="grid lg:grid-cols-[42%_58%]">

           

            <div className="bg-muted flex items-center justify-center p-6">

              <img
                src={awards[0].image}
                alt={awards[0].title}
                className="rounded-2xl shadow-2xl w-full h-full object-contain"
              />

            </div>

            

            <div className="p-8 lg:p-10">

              <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange/10 text-brand-orange px-4 py-1 text-sm font-semibold">
                <Star className="h-4 w-4 fill-brand-orange" />
                Featured Honour
              </span>

              <h2 className="mt-5 text-4xl font-display font-extrabold leading-tight">
                {awards[0].title}
              </h2>

              <div className="mt-5 flex flex-wrap gap-6 text-sm text-muted-foreground">

                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {awards[0].date}
                </div>

                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Award Recipient
                </div>

              </div>

              <div className="mt-8 rounded-2xl bg-muted p-6">

                <h3 className="text-xl font-bold">
                  Honoured Personality
                </h3>

                <p className="mt-2 text-lg font-semibold text-brand-blue">
                  {awards[0].recipient}
                </p>

              </div>

              <p className="mt-8 text-muted-foreground leading-8">

                {awards[0].description}

                <br /><br />

                This honour reflects ISSER's commitment towards
                recognising distinguished personalities whose
                contributions inspire society and strengthen the
                values of education, justice, research and
                humanitarian service.

              </p>

              <div className="mt-10 grid grid-cols-2 gap-4">

                <div className="rounded-xl border p-4">

                  <div className="font-semibold">
                    Award Category
                  </div>

                  <div className="text-sm text-muted-foreground mt-1">
                    National Honour
                  </div>

                </div>

                <div className="rounded-xl border p-4">

                  <div className="font-semibold">
                    Presented By
                  </div>

                  <div className="text-sm text-muted-foreground mt-1">
                    ISSER International
                  </div>

                </div>

                <div className="rounded-xl border p-4">

                  <div className="font-semibold">
                    Recognition
                  </div>

                  <div className="text-sm text-muted-foreground mt-1">
                    Excellence & Leadership
                  </div>

                </div>

                <div className="rounded-xl border p-4">

                  <div className="font-semibold">
                    Year
                  </div>

                  <div className="text-sm text-muted-foreground mt-1">
                    2026
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>




        <div className="mt-16">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-3xl font-display font-bold">
                Awards Gallery
              </h2>

              <p className="text-muted-foreground mt-2">
                Highlights from award ceremonies and recognition events.
              </p>

            </div>

          </div>

          <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                      {awards.slice(1).map((award) => (
            <div
              key={award.title}
              className="group overflow-hidden rounded-2xl bg-card ring-1 ring-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300 hover:-translate-y-2"
            >
              <div className="overflow-hidden bg-muted">

                <img
                  src={award.image}
                  alt={award.title}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

              </div>

              <div className="p-6">

                <span className="inline-flex items-center gap-2 rounded-full bg-brand-blue-soft px-3 py-1 text-xs font-semibold text-brand-blue">
                  <Award className="h-3.5 w-3.5" />
                  Recognition
                </span>

                <h3 className="mt-4 text-xl font-display font-bold leading-snug">
                  {award.title}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {award.date}
                </div>

                <p className="mt-4 text-sm leading-7 text-muted-foreground line-clamp-4">
                  {award.description}
                </p>

                <button className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-blue hover:gap-3 transition-all">
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>


      <div className="mt-20">

        <h2 className="text-3xl font-display font-bold text-center">
          Recognition Timeline
        </h2>

        <p className="text-center text-muted-foreground mt-3">
          Celebrating milestones achieved through excellence,
          education, research and social service.
        </p>

        <div className="mt-12 relative">

          {/* Vertical Line */}

          <div className="absolute left-5 top-0 bottom-0 w-1 bg-brand-orange/20 rounded-full"></div>

          <div className="space-y-10">

            <div className="relative pl-16">

              <div className="absolute left-0 top-1 h-10 w-10 rounded-full bg-brand-orange flex items-center justify-center text-white shadow-lg">
                <Trophy className="h-5 w-5" />
              </div>

              <h3 className="text-xl font-bold">
                2026
              </h3>

              <p className="mt-2 text-muted-foreground leading-7">
                ISSER Bharat Kesari Sammaan conferred upon
                Justice Chittatosh Mookerjee in recognition of
                distinguished contribution to the judiciary and
                public service.
              </p>

            </div>

            <div className="relative pl-16">

              <div className="absolute left-0 top-1 h-10 w-10 rounded-full bg-brand-blue flex items-center justify-center text-white shadow-lg">
                <Award className="h-5 w-5" />
              </div>

              <h3 className="text-xl font-bold">
                Global Recognition
              </h3>

              <p className="mt-2 text-muted-foreground leading-7">
                ISSER International received appreciation and
                recognition for its continuous efforts in
                education, research, community development and
                humanitarian initiatives.
              </p>

            </div>

            <div className="relative pl-16">

              <div className="absolute left-0 top-1 h-10 w-10 rounded-full bg-green-600 flex items-center justify-center text-white shadow-lg">
                <Medal className="h-5 w-5" />
              </div>

              <h3 className="text-xl font-bold">
                Looking Ahead
              </h3>

              <p className="mt-2 text-muted-foreground leading-7">
                ISSER continues its mission of recognizing
                outstanding personalities, promoting education,
                research excellence and empowering society through
                meaningful initiatives.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  </SiteLayout>

);
}