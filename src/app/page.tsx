import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { Projects } from "@/components/Projects";
import { Achievements } from "@/components/Achievements";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { BackToTopButton } from "@/components/BackToTopButton";
import { ChatWidget } from "@/components/ChatWidget";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MobileAppBar } from "@/components/MobileAppBar";
import { MobileTabBar } from "@/components/MobileTabBar";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_CONFIG } from "@/data/site";
import {
  getEffectiveProjects,
  getEffectiveServiceCards,
} from "@/lib/cmsStore";
import { buildBreadcrumbNode, buildFaqNode, getAbsoluteUrl } from "@/lib/seo";

export default async function HomePage() {
  const [serviceCards, projects] = await Promise.all([
    getEffectiveServiceCards(),
    getEffectiveProjects(),
  ]);
  const rootUrl = getAbsoluteUrl("/");
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${rootUrl}#profilepage`,
        url: rootUrl,
        name: "WordPress Developer in Madurai | Nivas Kumar, India",
        description:
          "Hire Nivas Kumar, a WordPress developer in Madurai, for responsive websites, WooCommerce stores, Elementor builds, SEO and performance optimization.",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${rootUrl}#website` },
        mainEntity: { "@id": `${rootUrl}#person` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.heroPhotoPath}`,
        },
        breadcrumb: { "@id": `${rootUrl}#breadcrumb` },
      },
      buildBreadcrumbNode([{ name: "Home", path: "/" }], "/"),
      buildFaqNode("/#faq", FAQ_ITEMS),
    ],
  };

  return (
    <MotionProvider>
      <JsonLd data={homeSchema} />
      <Navbar />
      <MobileAppBar />
      <main id="main-content">
        <Hero projects={projects} />
        <About />
        <Services items={serviceCards} />
        <TechStack />
        <Projects items={projects} />
        <Achievements />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTopButton />
      <ChatWidget />
      <MobileTabBar />
    </MotionProvider>
  );
}
