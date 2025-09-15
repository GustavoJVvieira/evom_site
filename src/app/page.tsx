import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { MissionAndValues } from '@/components/landing/course-listings';
import { AICourseSuggestion } from '@/components/landing/ai-course-suggestion';
import { Testimonials } from '@/components/landing/testimonials';
import { Instructors } from '@/components/landing/instructors';
import { Faq } from '@/components/landing/faq';
import { Footer } from '@/components/landing/footer';
import { Contact } from '@/components/landing/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <MissionAndValues />
        <Instructors />
        <AICourseSuggestion />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
