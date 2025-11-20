import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

interface RumorFormProps {
  onSubmit: (rumor: string) => void;
  isLoading: boolean;
}

export const RumorForm = ({ onSubmit, isLoading }: RumorFormProps) => {
  const [rumor, setRumor] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rumor.trim()) {
      onSubmit(rumor);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6">
      <div className="space-y-3">
        <label htmlFor="rumor" className="text-sm font-medium text-muted-foreground">
          Tapez une rumeur ci-dessous pour connaître sa véracité
        </label>
        <Textarea
          id="rumor"
          value={rumor}
          onChange={(e) => setRumor(e.target.value)}
          placeholder="Ex: Les vaccins causent l'autisme..."
          className="min-h-[120px] resize-none text-base"
          disabled={isLoading}
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full font-semibold"
        disabled={!rumor.trim() || isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Vérification en cours...
          </>
        ) : (
          "Vérifier"
        )}
      </Button>
    </form>
  );
};
