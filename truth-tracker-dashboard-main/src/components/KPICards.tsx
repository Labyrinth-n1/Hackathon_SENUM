import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, AlertTriangle, XCircle, Video } from "lucide-react";

interface KPICardsProps {
  stats: {
    totalAnalyzed: number;
    rumorsDetected: number;
    falseRumors: number;
    videosProduced: number;
  };
}

export function KPICards({ stats }: KPICardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Publications analysées</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalAnalyzed.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">Total depuis le lancement</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Rumeurs détectées</CardTitle>
          <AlertTriangle className="h-4 w-4 text-warning" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-warning">{stats.rumorsDetected.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">En cours de vérification</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Fake news validées</CardTitle>
          <XCircle className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">{stats.falseRumors.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">Informations erronées confirmées</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Vidéos produites</CardTitle>
          <Video className="h-4 w-4 text-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-success">{stats.videosProduced}</div>
          <p className="text-xs text-muted-foreground">Court-métrages éducatifs</p>
        </CardContent>
      </Card>
    </div>
  );
}
