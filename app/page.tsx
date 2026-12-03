import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhySannda from "@/components/WhySannda";
import Team from "@/components/Team";
import Work from "@/components/Work";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { mailto, services, site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.contact.email,
  foundingDate: String(site.established),
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  sameAs: [`https://instagram.com/${site.contact.instagram}`],
  knowsAbout: services.flatMap((s) => [s.title, ...s.items]),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", url: mailto },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\u003c"),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <WhySannda />
        <Team />
        <Work />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
