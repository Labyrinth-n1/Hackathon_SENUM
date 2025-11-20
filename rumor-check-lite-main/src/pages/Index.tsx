import { useState } from "react";
import { RumorForm } from "@/components/RumorForm";
import { ResultCard, VeracityStatus } from "@/components/ResultCard";
import { Shield } from "lucide-react";
import { toast } from "sonner";

interface VerificationResult {
  rumor: string;
  status: VeracityStatus;
  sources: string[];
}

const Index = () => {
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Simulation de vérification - plus tard on pourra connecter une vraie API
  const handleVerification = async (rumor: string) => {
    setIsLoading(true);
    setResult(null);

    // Simulation d'appel API
    setTimeout(() => {
      // Logique simple de simulation basée sur des mots-clés
      const lowerRumor = rumor.toLowerCase();
      let status: VeracityStatus = "uncertain";
      let sources: string[] = [];

      if (lowerRumor.includes("terre plate") || lowerRumor.includes("vaccin") && lowerRumor.includes("autisme")) {
        status = "false";
        sources = ["https://www.who.int", "https://www.science.org"];
      } else if (lowerRumor.includes("eau bout") || lowerRumor.includes("soleil")) {
        status = "true";
        sources = ["https://www.nasa.gov"];
      }

      setResult({
        rumor,
        status,
        sources,
      });
      setIsLoading(false);
      toast.success("Vérification terminée");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <header className="text-center mb-12 space-y-4">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary/10 rounded-2xl">
              <Shield className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Vérificateur de Rumeurs
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez la véracité des informations en quelques secondes grâce à notre outil de fact-checking
          </p>
        </header>

        <main className="space-y-12">
          <RumorForm onSubmit={handleVerification} isLoading={isLoading} />
          
          {result && (
            <ResultCard
              rumor={result.rumor}
              status={result.status}
              sources={result.sources}
            />
          )}
        </main>

        <footer className="mt-20 text-center text-sm text-muted-foreground">
          <p>
            Outil de démonstration · Les résultats sont simulés
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
