'use client';

import { useState } from 'react';
import { usePerformanceData } from '@/hooks/use-performance-data';
import { generatePersonalizedRecommendations } from '@/ai/flows/personalized-recommendations';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader, Sparkles } from 'lucide-react';

export default function RecommendationsGenerator() {
  const { getSummary, data } = usePerformanceData();
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);
    try {
      const performanceSummary = getSummary();
      const result = await generatePersonalizedRecommendations({
        performanceData: performanceSummary,
        userGoals: 'Improve overall math and logic skills for better IQ.',
      });
      setRecommendations(result.recommendations);
    } catch (e) {
      console.error(e);
      setError('Failed to generate recommendations. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const hasData = data && (data.math.length > 0 || data.logic.length > 0);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-accent" />
          AI-Powered Recommendations
        </CardTitle>
        <CardDescription>
          Get personalized tips to boost your performance based on your gameplay.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {!hasData && (
          <div className="text-center text-muted-foreground p-8 border-dashed border-2 rounded-lg">
            Play a few games to unlock your personalized recommendations!
          </div>
        )}

        <Button onClick={handleGenerate} disabled={isLoading || !hasData}>
          {isLoading ? (
            <>
              <Loader className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate My Recommendations'
          )}
        </Button>

        {error && (
            <div className="text-destructive p-4 bg-destructive/10 rounded-lg">{error}</div>
        )}
        
        {recommendations && (
            <Card className="bg-background">
                <CardHeader>
                    <CardTitle>Your Personalized Plan</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                    <pre className="whitespace-pre-wrap font-sans text-sm">{recommendations}</pre>
                </CardContent>
            </Card>
        )}
      </CardContent>
    </Card>
  );
}
