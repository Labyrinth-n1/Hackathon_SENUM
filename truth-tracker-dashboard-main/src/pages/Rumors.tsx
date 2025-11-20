import { useState } from "react";
import { RumorsTable } from "@/components/RumorsTable";
import { RumorDetailModal } from "@/components/RumorDetailModal";
import { mockRumors } from "@/data/mockData";
import { Rumor } from "@/types/rumor";

export default function Rumors() {
  const [selectedRumor, setSelectedRumor] = useState<Rumor | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleViewDetail = (rumor: Rumor) => {
    setSelectedRumor(rumor);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Rumeurs détectées</h1>
        <p className="text-muted-foreground">
          Liste complète des publications suspectes analysées par le système
        </p>
      </div>

      <RumorsTable rumors={mockRumors} onViewDetail={handleViewDetail} />
      <RumorDetailModal
        rumor={selectedRumor}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}
