import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookOpen, Star, Users } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Digital Marketing Masterclass',
    description: 'Master SEO, social media, content marketing and more to grow any business.',
    instructor: 'Alex Johnson',
    price: '$49.99',
    imageId: 'course-1',
    lessons: 25,
    rating: 4.8,
    students: 1200
  },
  {
    id: 2,
    title: 'The Complete Web Developer Course',
    description: 'Learn to build websites and web apps with HTML, CSS, JavaScript, React, and more.',
    instructor: 'Maria Garcia',
    price: '$89.99',
    imageId: 'course-2',
    lessons: 52,
    rating: 4.9,
    students: 3500
  },
  {
    id: 3,
    title: 'Graphic Design for Beginners',
    description: 'Unlock your creativity and learn the fundamentals of graphic design with this course.',
    instructor: 'David Chen',
    price: '$39.99',
    imageId: 'course-3',
    lessons: 18,
    rating: 4.7,
    students: 850
  },
  {
    id: 4,
    title: 'Data Science & Machine Learning',
    description: 'A comprehensive guide to data science, from Python basics to advanced machine learning models.',
    instructor: 'Alex Johnson',
    price: '$99.99',
    imageId: 'course-4',
    lessons: 45,
    rating: 4.8,
    students: 2100
  },
];

export function CourseListings() {
  return (
    <section id="courses" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Our Featured Courses</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore our curated selection of high-quality courses designed to help you achieve your goals.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course) => {
            const image = PlaceHolderImages.find((img) => img.id === course.imageId);
            return (
              <Card key={course.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
                {image && (
                  <CardHeader className="p-0">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="aspect-video w-full object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </CardHeader>
                )}
                <CardContent className="flex-1 p-6">
                  <CardTitle className="mb-2">{course.title}</CardTitle>
                  <CardDescription className="mb-4">{course.description}</CardDescription>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1"><BookOpen className="w-4 h-4"/> {course.lessons} Lessons</div>
                    <div className="flex items-center gap-1"><Users className="w-4 h-4"/> {course.students.toLocaleString()}</div>
                    <div className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400"/> {course.rating}</div>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-between items-center">
                  <div className="text-2xl font-bold">{course.price}</div>
                  <Button variant="outline">Enroll Now</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
