import { PhoneStage } from "@/components/phone/PhoneStage";
import { About } from "@/components/sections/About";
import { Apps } from "@/components/sections/Apps";
import { Arsenal } from "@/components/sections/Arsenal";
import { Career } from "@/components/sections/Career";
import { Connect } from "@/components/sections/Connect";
import { Hero } from "@/components/sections/Hero";
import { Leadership } from "@/components/sections/Leadership";
import { profile, seo, skillGroups } from "@/lib/data";
import { siteUrl } from "@/lib/site";

const personId = `${siteUrl}/#person`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      jobTitle: profile.title,
      worksFor: { "@type": "Organization", name: profile.current.company },
      email: `mailto:${profile.email}`,
      url: siteUrl,
      image: `${siteUrl}${profile.photo}`,
      sameAs: [profile.linkedin, profile.github].filter(Boolean),
      alumniOf: { "@type": "CollegeOrUniversity", name: "Godawari College" },
      knowsLanguage: profile.languages,
      knowsAbout: skillGroups.find((g) => g.id === "mobile")?.items,
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: profile.name, description: seo.description, publisher: { "@id": personId } },
    { "@type": "ProfilePage", "@id": `${siteUrl}/#profile`, url: siteUrl, name: seo.title, mainEntity: { "@id": personId }, isPartOf: { "@id": `${siteUrl}/#website` } },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main id="main" className="mx-auto max-w-6xl px-4 pt-[calc(4rem+env(safe-area-inset-top))] sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="mx-auto w-full min-w-0 max-w-2xl lg:max-w-none">
          <section id="boot" aria-label="Introduction">
            <Hero />
            <About />
          </section>
          <Career />
          <Apps />
          <Arsenal />
          <Leadership />
          <Connect />
        </div>
        <PhoneStage />
      </main>
    </>
  );
}
