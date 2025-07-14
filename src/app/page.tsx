import { Navigation } from '@/components/Navigation';
import { HeroOptimized as Hero } from '@/components/HeroOptimized';
import { VideoPreview } from '@/components/VideoPreview';
import { Features } from '@/components/Features';
import { TechStack } from '@/components/TechStack';
import { Testimonials } from '@/components/Testimonials';
import { Instructor } from '@/components/Instructor';
import { Pricing } from '@/components/Pricing';
import { FAQ } from '@/components/FAQ';
import { EmailCapture } from '@/components/EmailCapture';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <VideoPreview />
        <Features />
        <TechStack />
        <Testimonials />
        <Instructor />
        <Pricing />
        <FAQ />
        <EmailCapture />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
