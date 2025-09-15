"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Wand2 } from 'lucide-react';

export function AICourseSuggestion() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResult(null);

    // Simulate AI call
    setTimeout(() => {
      setResult("Based on your interest in 'marketing' and goal to 'get a promotion', we suggest our 'Advanced Digital Marketing' and 'SEO Strategy' courses.");
      setLoading(false);
    }, 2000);
  };

  return (
    <section id="ai-suggester" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <Card className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="grid md:grid-cols-2">
            <div className="p-6 md:p-8">
              <CardHeader>
                <Wand2 className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="font-headline text-2xl md:text-3xl">Not sure where to start?</CardTitle>
                <CardDescription className="text-muted-foreground md:text-lg">
                  Let our AI guide you to the perfect course.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="interests">Your interests</Label>
                    <Input id="interests" placeholder="e.g., marketing, coding, design" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal">Your professional goal</Label>
                    <Select>
                      <SelectTrigger id="goal">
                        <SelectValue placeholder="Select a goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new-career">Start a new career</SelectItem>
                        <SelectItem value="promotion">Get a promotion</SelectItem>
                        <SelectItem value="new-skill">Learn a new skill</SelectItem>
                        <SelectItem value="hobby">Explore a hobby</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      'Get Suggestions'
                    )}
                  </Button>
                </form>
              </CardContent>
            </div>
            <div className="flex items-center justify-center p-6 md:p-8 bg-card rounded-r-lg">
              {loading && <Loader2 className="h-12 w-12 animate-spin text-primary" />}
              {result && (
                <div className="text-center space-y-2">
                  <h3 className="font-semibold">Our Recommendation:</h3>
                  <p className="text-muted-foreground">{result}</p>
                </div>
              )}
              {!loading && !result && (
                <div className="text-center text-muted-foreground">
                  <p>Your personalized course suggestions will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
