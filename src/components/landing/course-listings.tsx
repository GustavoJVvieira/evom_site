import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookOpen, Star, Users } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Mestrado em Marketing Digital',
    description: 'Domine SEO, mídias sociais, marketing de conteúdo e muito mais para expandir qualquer negócio.',
    instructor: 'Alex Johnson',
    price: 'R$49,99',
    imageId: 'course-1',
    lessons: 25,
    rating: 4.8,
    students: 1200
  },
  {
    id: 2,
    title: 'Curso Completo de Desenvolvedor Web',
    description: 'Aprenda a construir sites e aplicativos da web com HTML, CSS, JavaScript, React e muito mais.',
    instructor: 'Maria Garcia',
    price: 'R$89,99',
    imageId: 'course-2',
    lessons: 52,
    rating: 4.9,
    students: 3500
  },
  {
    id: 3,
    title: 'Design Gráfico para Iniciantes',
    description: 'Desbloqueie sua criatividade e aprenda os fundamentos do design gráfico com este curso.',
    instructor: 'David Chen',
    price: 'R$39,99',
    imageId: 'course-3',
    lessons: 18,
    rating: 4.7,
    students: 850
  },
  {
    id: 4,
    title: 'Ciência de Dados e Machine Learning',
    description: 'Um guia completo para a ciência de dados, desde o básico de Python até modelos avançados de machine learning.',
    instructor: 'Alex Johnson',
    price: 'R$99,99',
    imageId: 'course-4',
    lessons: 45,
    rating: 4.8,
    students: 2100
  },
];

export function CourseListings() {
  return (
    <section id="courses" className="relative w-full py-20 md:py-32 bg-secondary/50 overflow-hidden">
       <div className="absolute inset-0 z-0 opacity-20" style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 50%)',
          animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }}/>
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Exemplos</div>
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Inspire-se para o seu Próximo Curso</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Veja exemplos de cursos de sucesso criados em nossa plataforma. O próximo pode ser o seu.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {courses.map((course) => {
            const image = PlaceHolderImages.find((img) => img.id === course.imageId);
            return (
              <Card key={course.id} className="bg-background/50 backdrop-blur-sm flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 hover:shadow-primary/20">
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
                  <CardTitle className="mb-2 font-headline text-xl">{course.title}</CardTitle>
                  <CardDescription className="mb-4 text-base">{course.description}</CardDescription>
                  <div className="flex justify-between text-sm text-muted-foreground pt-2 border-t">
                    <div className="flex items-center gap-1"><BookOpen className="w-4 h-4"/> {course.lessons} Lições</div>
                    <div className="flex items-center gap-1"><Users className="w-4 h-4"/> {course.students.toLocaleString()}</div>
                    <div className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400"/> {course.rating}</div>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-between items-center">
                  <div className="text-2xl font-bold">{course.price}</div>
                  <Button>Ver Detalhes</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}