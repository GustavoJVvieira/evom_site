import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Evolanding?",
    answer: "Evolanding is an online learning platform that offers a wide range of courses taught by industry experts. Our mission is to make high-quality education accessible to everyone, everywhere.",
  },
  {
    question: "Are there any prerequisites for the courses?",
    answer: "Most of our beginner-level courses have no prerequisites. For more advanced courses, the required prior knowledge will be listed on the course description page. Our AI Course Suggestion tool can also help you find the right starting point.",
  },
  {
    question: "Can I get a refund if I'm not satisfied?",
    answer: "Yes, we offer a 30-day money-back guarantee on all our courses. If you're not satisfied for any reason, you can request a full refund within 30 days of purchase.",
  },
  {
    question: "Do I get a certificate upon completion?",
    answer: "Yes, upon successful completion of any course, you will receive a verifiable certificate that you can share on your resume, LinkedIn profile, or with your employer.",
  },
  {
    question: "How long do I have access to the courses?",
    answer: "Once you purchase a course, you get lifetime access to it. You can learn at your own pace and revisit the material anytime you want.",
  },
];


export function Faq() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">Frequently Asked Questions</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Have questions? We've got answers.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
