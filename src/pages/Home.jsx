import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import TechScroller from '../components/TechScroller';
import StatsSection from '../components/StatsSection';
import CourseFinder from '../components/CourseFinder';
import CoursesSection from '../components/CoursesSection';
import WhySection from '../components/WhySection';
import TestimonialsSection from '../components/TestimonialsSection';
import PlacementSection from '../components/PlacementSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-white text-gray-900">
      <Navbar />
      <HeroBanner />
      <TechScroller />
      <StatsSection />
      <CourseFinder />
      <CoursesSection />
      <WhySection />
      <TestimonialsSection />
      <PlacementSection />
      <Footer />
    </div>
  );
}