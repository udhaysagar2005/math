import ProgressCharts from "@/components/progress-charts";

export default function ProgressPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                    Your Progress
                </h1>
                <p className="text-lg text-muted-foreground">
                    Track your journey, see your strengths, and conquer new challenges.
                </p>
            </div>
            <ProgressCharts />
        </div>
    );
}
