import HeroSection from "@/components/sections/hero-section";
import FeaturesSection from "@/components/sections/features-section";
import FooterSection from "@/components/sections/footer-section";
import AboutSection from "@/components/sections/about-section";
import BlogSection from "@/components/sections/blog-section";
import ContactSection from "@/components/sections/contact-section";
export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <BlogSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
