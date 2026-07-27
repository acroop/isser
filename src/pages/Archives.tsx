import { SiteLayout, PageHero } from "../components/site/SiteLayout.tsx";

export default function Archives() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Media"
        title="Archives"
        subtitle="Past events, activities, reports and memories."
      />

      <div className="container-page py-16">
        Archives Page
      </div>
    </SiteLayout>
  );
}