'use client';

import { useMemo } from 'react';
import { usePerformanceData } from '@/hooks/use-performance-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--primary))",
  },
  accuracy: {
    label: "Accuracy (%)",
    color: "hsl(var(--accent))",
  },
  math: {
    label: 'Math',
    color: 'hsl(var(--chart-1))',
  },
  logic: {
    label: 'Logic',
    color: 'hsl(var(--chart-2))',
  },
};

export default function ProgressCharts() {
  const { data } = usePerformanceData();
  const progressImage = PlaceHolderImages.find(p => p.id === 'progress-chart-hero');

  const mathChartData = useMemo(() => {
    if (!data?.math) return [];
    return data.math.map((record, index) => ({
      session: `Session ${index + 1}`,
      score: record.score,
      accuracy: record.total > 0 ? (record.correct / record.total) * 100 : 0,
    }));
  }, [data]);

  const logicChartData = useMemo(() => {
    if (!data?.logic) return [];
    return data.logic.map((record, index) => ({
      session: `Session ${index + 1}`,
      score: record.score,
      accuracy: record.total > 0 ? (record.correct / record.total) * 100 : 0,
    }));
  }, [data]);

  const overallAccuracyData = useMemo(() => {
    if (!data) return [];
    const mathTotal = data.math.reduce((acc, r) => acc + r.total, 0);
    const mathCorrect = data.math.reduce((acc, r) => acc + r.correct, 0);
    const mathAccuracy = mathTotal > 0 ? (mathCorrect / mathTotal) * 100 : 0;

    const logicTotal = data.logic.reduce((acc, r) => acc + r.total, 0);
    const logicCorrect = data.logic.reduce((acc, r) => acc + r.correct, 0);
    const logicAccuracy = logicTotal > 0 ? (logicCorrect / logicTotal) * 100 : 0;
    
    return [
        { category: 'Math', accuracy: parseFloat(mathAccuracy.toFixed(1)) },
        { category: 'Logic', accuracy: parseFloat(logicAccuracy.toFixed(1)) }
    ];
  }, [data]);

  if (!data || (data.math.length === 0 && data.logic.length === 0)) {
    return (
       <Card className="w-full max-w-2xl mx-auto text-center">
          <CardHeader>
            <CardTitle>No Progress Yet</CardTitle>
            <CardDescription>Play some games to see your progress here!</CardDescription>
          </CardHeader>
          <CardContent>
            {progressImage && (
                 <Image
                  src={progressImage.imageUrl}
                  alt={progressImage.description}
                  width={600}
                  height={400}
                  className="object-cover rounded-lg"
                  data-ai-hint={progressImage.imageHint}
                />
            )}
          </CardContent>
        </Card>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Math Challenge Progress</CardTitle>
          <CardDescription>Scores over the last {mathChartData.length} sessions.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <LineChart data={mathChartData} margin={{ left: 12, right: 12 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="session" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="score" type="monotone" stroke="var(--color-score)" strokeWidth={2} dot={true} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Logic Puzzle Progress</CardTitle>
          <CardDescription>Scores over the last {logicChartData.length} sessions.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <LineChart data={logicChartData} margin={{ left: 12, right: 12 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="session" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="score" type="monotone" stroke="var(--color-score)" strokeWidth={2} dot={true} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Overall Accuracy</CardTitle>
                <CardDescription>Your overall accuracy in each category.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                    <BarChart data={overallAccuracyData} layout="vertical" margin={{ left: 12, right: 12 }}>
                        <CartesianGrid horizontal={false} />
                        <YAxis dataKey="category" type="category" tickLine={false} axisLine={false} tickMargin={8} />
                        <XAxis type="number" domain={[0, 100]} unit="%" />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <Bar dataKey="accuracy" radius={5}>
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    </div>
  );
}
