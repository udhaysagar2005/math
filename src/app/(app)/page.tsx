import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calculator, Puzzle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const mathImage = PlaceHolderImages.find(p => p.id === 'math-challenge-hero');
  const logicImage = PlaceHolderImages.find(p => p.id === 'logic-puzzle-hero');

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Welcome to BrainBoost Math
        </h1>
        <p className="text-lg text-muted-foreground">
          Sharpen your mind. Elevate your skills. Let the games begin!
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-lg">
          {mathImage && (
            <div className="aspect-video overflow-hidden">
               <Image
                  src={mathImage.imageUrl}
                  alt={mathImage.description}
                  width={600}
                  height={400}
                  className="object-cover"
                  data-ai-hint={mathImage.imageHint}
                />
            </div>
          )}
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-6 w-6 text-primary" />
              Math Challenges
            </CardTitle>
            <CardDescription>
              Test your calculation speed and accuracy with a variety of arithmetic problems.
            </CardDescription>
          </CardHeader>
          <CardContent className="mt-auto">
            <Link href="/math-challenge" className="w-full">
              <Button asChild={false} className="w-full">
                Start Challenge <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="flex flex-col overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-lg">
          {logicImage && (
             <div className="aspect-video overflow-hidden">
               <Image
                  src={logicImage.imageUrl}
                  alt={logicImage.description}
                  width={600}
                  height={400}
                  className="object-cover"
                  data-ai-hint={logicImage.imageHint}
                />
            </div>
          )}
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Puzzle className="h-6 w-6 text-primary" />
              Logic Puzzles
            </CardTitle>
            <CardDescription>
              Enhance your problem-solving skills with pattern recognition and sequence challenges.
            </CardDescription>
          </CardHeader>
          <CardContent className="mt-auto">
            <Link href="/logic-puzzle" className="w-full">
              <Button asChild={false} className="w-full">
                Start Puzzle <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
