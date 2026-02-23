import HeroSection from '@/components/public/HeroSection';
import MenuCategories from '@/components/public/MenuCategories';
import FlavorChart from '@/components/public/FlavorChart';
import WhyChooseUs from '@/components/public/WhyChooseUs';
import DealsSection from '@/components/public/DealsSection';
import ReviewsSection from '@/components/public/ReviewsSection';
import PartnersSection from '@/components/public/PartnersSection';
import Footer from '@/components/public/Footer';
import Navbar from '@/components/public/Navbar';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <MenuCategories />
      <FlavorChart />
      <WhyChooseUs />
      <DealsSection />
      <ReviewsSection />
      <PartnersSection />
      <Footer />
    </main>
  );
}
