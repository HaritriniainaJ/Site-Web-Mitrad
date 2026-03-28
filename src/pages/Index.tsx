import Navbar from "@/components/Navbar";
import FloatingParticles from "@/components/FloatingParticles";
import CustomCursor from "@/components/CustomCursor";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import PricingSection from "@/components/PricingSection";
import RoadmapSection from "@/components/RoadmapSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProgramsSection from "@/components/ProgramsSection";
// import ResourcesCTA from "@/components/ResourcesCTA";
import CertificatesSection from "@/components/CertificatesSection";
import VideoTestimonials from "@/components/VideoTestimonials";
//import ProofsSection from "@/components/ProofsSection";
import JournalSection from "@/components/JournalSection";
// import MembersSection from "@/components/MembersSection";
import CallSection from "@/components/CallSection";
import ComparisonSection from "@/components/ComparisonSection";
import FAQSection from "@/components/FAQSection";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import Footer from "@/components/Footer";
import BiggestPayoutPopup from "@/components/BiggestPayoutPopup";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <FloatingParticles />
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <PricingSection />
        <RoadmapSection />
        <FeaturesSection />
        <ProgramsSection />
        <CertificatesSection />
        <VideoTestimonials />
        <JournalSection />
        <CallSection />
        <ComparisonSection />
        <FAQSection />
        <DisclaimerBanner />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
