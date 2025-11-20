import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockCreativeProjects } from "@/data/mockData";
import { FileText, Film, Scissors, Tv } from "lucide-react";

const statusConfig = {
  writing: {
    label: "Écriture",
    icon: FileText,
    color: "text-info",
    progress: 25,
  },
  filming: {
    label: "Tournage",
    icon: Film,
    color: "text-warning",
    progress: 50,
  },
  editing: {
    label: "Montage",
    icon: Scissors,
    color: "text-accent",
    progress: 75,
  },
  published: {
    label: "Diffusé",
    icon: Tv,
    color: "text-success",
    progress: 100,
  },
};

export default function Creative() {
  const projectsByStatus = {
    writing: mockCreativeProjects.filter((p) => p.status === "writing"),
    filming: mockCreativeProjects.filter((p) => p.status === "filming"),
    editing: mockCreativeProjects.filter((p) => p.status === "editing"),
    published: mockCreativeProjects.filter((p) => p.status === "published"),
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Équipe créative</h1>
        <p className="text-muted-foreground">
          Production de court-métrages éducatifs sur les fake news
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {Object.entries(statusConfig).map(([status, config]) => {
          const count = projectsByStatus[status as keyof typeof projectsByStatus].length;
          const Icon = config.icon;
          return (
            <Card key={status}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{config.label}</CardTitle>
                <Icon className={`h-4 w-4 ${config.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{count}</div>
                <p className="text-xs text-muted-foreground">projet{count > 1 ? "s" : ""}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Projects by Status */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">Tous ({mockCreativeProjects.length})</TabsTrigger>
          <TabsTrigger value="writing">Écriture ({projectsByStatus.writing.length})</TabsTrigger>
          <TabsTrigger value="filming">Tournage ({projectsByStatus.filming.length})</TabsTrigger>
          <TabsTrigger value="editing">Montage ({projectsByStatus.editing.length})</TabsTrigger>
          <TabsTrigger value="published">Diffusés ({projectsByStatus.published.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-6">
          {mockCreativeProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </TabsContent>

        {Object.keys(statusConfig).map((status) => (
          <TabsContent key={status} value={status} className="space-y-4 mt-6">
            {projectsByStatus[status as keyof typeof projectsByStatus].map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  const config = statusConfig[project.status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-1">{project.rumorTitle}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Rumeur #{project.rumorId} • Assigné à {project.assignedTo}
            </p>
          </div>
          <Badge variant="outline" className="flex items-center gap-1">
            <Icon className={`h-3 w-3 ${config.color}`} />
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold mb-1">Description</h4>
          <p className="text-sm text-muted-foreground">{project.description}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-1">Morale</h4>
          <p className="text-sm text-muted-foreground italic">"{project.moralLesson}"</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progression</span>
            <span className="font-medium">{config.progress}%</span>
          </div>
          <Progress value={config.progress} className="h-2" />
        </div>

        <div className="flex justify-between text-xs text-muted-foreground pt-2 border-t">
          <span>Créé le {new Date(project.createdAt).toLocaleDateString("fr-FR")}</span>
          <span>Mis à jour le {new Date(project.updatedAt).toLocaleDateString("fr-FR")}</span>
        </div>
      </CardContent>
    </Card>
  );
}
