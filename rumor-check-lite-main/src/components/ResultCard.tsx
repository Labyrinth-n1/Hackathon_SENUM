import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, CheckCircle, XCircle, HelpCircle } from "lucide-react";

export type VeracityStatus = "true" | "false" | "uncertain";

interface ResultCardProps {
  rumor: string;
  status: VeracityStatus;
  sources?: string[];
}

const statusConfig = {
  true: {
    label: "Vrai",
    icon: CheckCircle,
    className: "bg-success text-success-foreground",
  },
  false: {
    label: "Faux",
    icon: XCircle,
    className: "bg-destructive text-destructive-foreground",
  },
  uncertain: {
    label: "Incertain",
    icon: HelpCircle,
    className: "bg-warning text-warning-foreground",
  },
};

export const ResultCard = ({ rumor, status, sources = [] }: ResultCardProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className="w-full max-w-2xl mx-auto p-6 space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Badge className={`${config.className} px-3 py-1.5 flex items-center gap-2`}>
            <Icon className="h-4 w-4" />
            <span className="font-semibold">{config.label}</span>
          </Badge>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Rumeur analysée
          </h3>
          <p className="text-foreground leading-relaxed">{rumor}</p>
        </div>
      </div>

      {sources.length > 0 && (
        <div className="pt-4 border-t space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Sources fiables
          </h4>
          <div className="space-y-2">
            {sources.map((source, index) => (
              <a
                key={index}
                href={source}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm group"
              >
                <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                <span className="underline underline-offset-4">{source}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
