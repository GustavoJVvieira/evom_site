import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Linkedin, Twitter } from 'lucide-react';
import { Button } from '../ui/button';

const instructors = [
  {
    id: 1,
    name: 'Alex Johnson',
    title: 'Lead Marketing Strategist',
    bio: 'Alex has over 10 years of experience in digital marketing and has helped multiple Fortune 500 companies scale their online presence.',
    imageId: 'instructor-1',
  },
  {
    id: 2,
    name: 'Maria Garcia',
    title: 'Senior Software Engineer',
    bio: 'Maria is a full-stack developer with a passion for teaching. She specializes in JavaScript frameworks and has built applications used by millions.',
    imageId: 'instructor-2',
  },
  {
    id: 3,
    name: 'David Chen',
    title: 'Principal Designer at Studio G',
    bio: "David's work blends artistry with user-centric design principles. He has led design teams for major tech companies and startups alike.",
    imageId: 'instructor-3',
  },
];

export function Instructors() {
  return (
    <section id="instructors" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Learn from the Best</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Our instructors are industry leaders with years of real-world experience.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
          {instructors.map((instructor) => {
            const image = PlaceHolderImages.find((img) => img.id === instructor.imageId);
            return (
              <Card key={instructor.id} className="text-center overflow-hidden group">
                <div className="relative h-56 bg-secondary">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold">{instructor.name}</h3>
                  <p className="text-primary font-medium">{instructor.title}</p>
                  <p className="text-muted-foreground mt-2 text-sm">{instructor.bio}</p>
                  <div className="mt-4 flex justify-center gap-2">
                    <Button variant="ghost" size="icon">
                        <Twitter className="h-5 w-5" />
                        <span className="sr-only">Twitter</span>
                    </Button>
                    <Button variant="ghost" size="icon">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
