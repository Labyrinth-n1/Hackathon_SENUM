import { useState } from "react";
import { Rumor } from "@/types/rumor";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, Search } from "lucide-react";

interface RumorsTableProps {
  rumors: Rumor[];
  onViewDetail: (rumor: Rumor) => void;
}

const statusBadgeVariant = {
  pending: "warning",
  verified: "info",
  false: "destructive",
} as const;

const statusLabel = {
  pending: "En attente",
  verified: "Vérifiée",
  false: "Fausse",
};

const getScoreColor = (score: number) => {
  if (score < 30) return "text-destructive";
  if (score < 60) return "text-warning";
  return "text-success";
};

export function RumorsTable({ rumors, onViewDetail }: RumorsTableProps) {
  const [search, setSearch] = useState("");
  const [platformFilter, setPlatformFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredRumors = rumors.filter((rumor) => {
    const matchesSearch =
      rumor.title.toLowerCase().includes(search.toLowerCase()) ||
      rumor.author.toLowerCase().includes(search.toLowerCase());
    const matchesPlatform = platformFilter === "all" || rumor.platform === platformFilter;
    const matchesStatus = statusFilter === "all" || rumor.status === statusFilter;
    return matchesSearch && matchesPlatform && matchesStatus;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher par titre ou auteur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={platformFilter} onValueChange={setPlatformFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Plateforme" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes plateformes</SelectItem>
            <SelectItem value="Facebook">Facebook</SelectItem>
            <SelectItem value="TikTok">TikTok</SelectItem>
            <SelectItem value="Twitter">Twitter</SelectItem>
            <SelectItem value="YouTube">YouTube</SelectItem>
            <SelectItem value="Blogs">Blogs</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous statuts</SelectItem>
            <SelectItem value="pending">En attente</SelectItem>
            <SelectItem value="verified">Vérifiée</SelectItem>
            <SelectItem value="false">Fausse</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Titre</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Plateforme</TableHead>
              <TableHead>Auteur</TableHead>
              <TableHead className="text-center">Score</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRumors.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  Aucune rumeur trouvée
                </TableCell>
              </TableRow>
            ) : (
              filteredRumors.map((rumor) => (
                <TableRow key={rumor.id}>
                  <TableCell className="font-mono text-xs">{rumor.id}</TableCell>
                  <TableCell className="font-medium max-w-xs truncate">
                    {rumor.title}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(rumor.date).toLocaleDateString("fr-FR")}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{rumor.platform}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{rumor.author}</TableCell>
                  <TableCell className="text-center">
                    <span className={`font-bold ${getScoreColor(rumor.credibilityScore)}`}>
                      {rumor.credibilityScore}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant[rumor.status] as any}>
                      {statusLabel[rumor.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewDetail(rumor)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Détail
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
