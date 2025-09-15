import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { CourseListings } from '@/components/landing/course-listings';
import { AICourseSuggestion } from '@/components/landing/ai-course-suggestion';
import { Testimonials } from '@/components/landing/testimonials';
import { Instructors } from '@/components/landing/instructors';
import { Faq } from '@/components/landing/faq';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-background">
      <Header />
      <main className="flex-1 w-full">
        <Hero />
        <CourseListings />
        <AICourseSuggestion />
        <Testimonials />
        <Instructors />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
