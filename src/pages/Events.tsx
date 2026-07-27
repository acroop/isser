import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";

export default function Events() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Media"
        title="Recent Events"
        subtitle="Explore the latest events, workshops and outreach programs organized by ISSER."
      />

      <div className="container-page py-16">
        Recent Events Page
      </div>
    </SiteLayout>
  );
}