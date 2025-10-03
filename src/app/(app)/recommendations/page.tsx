import RecommendationsGenerator from "@/components/recommendations-generator";

export default function RecommendationsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                    Personalized Recommendations
                </h1>
                <p className="text-lg text-muted-foreground">
                    Let our AI guide you on your path to cognitive excellence.
                </p>
            </div>
            <div className="flex justify-center">
              <RecommendationsGenerator />
            </div>
        </div>
    );
}
