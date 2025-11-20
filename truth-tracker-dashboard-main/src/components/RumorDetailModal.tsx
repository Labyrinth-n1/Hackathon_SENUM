import { Rumor } from "@/types/rumor";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertCircle, CheckCircle, Users, Archive } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface RumorDetailModalProps {
  rumor: Rumor | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusColors = {
  pending: "text-warning",
  verified: "text-info",
  false: "text-destructive",
};

export function RumorDetailModal({ rumor, open, onOpenChange }: RumorDetailModalProps) {
  if (!rumor) return null;

  const handleAssignToCreative = () => {
    toast({
      title: "Assigné à l'équipe créative",
      description: `La rumeur "${rumor.title}" a été ajoutée à la file de production.`,
    });
    onOpenChange(false);
  };

  const handleArchive = () => {
    toast({
      title: "Rumeur archivée",
      description: "Cette rumeur a été archivée avec succès.",
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-xl">{rumor.title}</DialogTitle>
          <DialogDescription>
            Détails de la rumeur #{rumor.id}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-200px)]">
          <div className="space-y-6 pr-4">
            {/* Metadata */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Date</p>
                <p className="font-medium">{new Date(rumor.date).toLocaleDateString("fr-FR")}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Plateforme</p>
                <Badge variant="outline">{rumor.platform}</Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Auteur</p>
                <p className="font-medium">{rumor.author}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Score de crédibilité</p>
                <p className={`text-2xl font-bold ${statusColors[rumor.status]}`}>
                  {rumor.credibilityScore}%
                </p>
              </div>
            </div>

            <Separator />

            {/* Content */}
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Contenu de la publication
              </h3>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm">{rumor.content}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Source: {rumor.source}
              </p>
            </div>

            {/* Justification */}
            {rumor.justification && (
              <>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    Justification et vérification
                  </h3>
                  <div className="bg-success/10 border border-success/20 p-4 rounded-lg">
                    <p className="text-sm">{rumor.justification}</p>
                  </div>
                </div>
              </>
            )}

            {/* Sources */}
            {rumor.sources && rumor.sources.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Sources fiables consultées</h3>
                <div className="flex flex-wrap gap-2">
                  {rumor.sources.map((source, index) => (
                    <Badge key={index} variant="secondary">
                      {source}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Verification History */}
            {rumor.verificationHistory && rumor.verificationHistory.length > 0 && (
              <>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-3">Historique des vérifications</h3>
                  <div className="space-y-3">
                    {rumor.verificationHistory.map((entry, index) => (
                      <div key={index} className="flex gap-3 text-sm">
                        <div className="text-muted-foreground min-w-[80px]">
                          {new Date(entry.date).toLocaleDateString("fr-FR")}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{entry.action}</p>
                          <p className="text-muted-foreground text-xs">
                            Par {entry.user}: {entry.notes}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </ScrollArea>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
          <Button onClick={handleAssignToCreative} className="flex-1">
            <Users className="h-4 w-4 mr-2" />
            Assigner à l'équipe créative
          </Button>
          <Button variant="outline" onClick={handleArchive} className="flex-1">
            <Archive className="h-4 w-4 mr-2" />
            Archiver
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
