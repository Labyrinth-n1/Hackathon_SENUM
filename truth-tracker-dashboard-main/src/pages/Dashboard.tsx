import { KPICards } from "@/components/KPICards";
import { ChartsSection } from "@/components/ChartsSection";

export default function Dashboard() {
  const stats = {
    totalAnalyzed: 12458,
    rumorsDetected: 429,
    falseRumors: 284,
    videosProduced: 15,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
        <p className="text-muted-foreground">
          Vue d'ensemble du système de détection de fake news
        </p>
      </div>

      <KPICards stats={stats} />
      <ChartsSection />
    </div>
  );
}
