import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Line, LineChart, Bar, BarChart, Pie, PieChart, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const dailyData = [
  { date: "Lun", rumors: 12 },
  { date: "Mar", rumors: 19 },
  { date: "Mer", rumors: 15 },
  { date: "Jeu", rumors: 25 },
  { date: "Ven", rumors: 22 },
  { date: "Sam", rumors: 18 },
  { date: "Dim", rumors: 14 },
];

const credibilityData = [
  { range: "0-20%", count: 45 },
  { range: "20-40%", count: 67 },
  { range: "40-60%", count: 89 },
  { range: "60-80%", count: 52 },
  { range: "80-100%", count: 31 },
];

const platformData = [
  { name: "Facebook", value: 145, color: "#1877F2" },
  { name: "TikTok", value: 98, color: "#000000" },
  { name: "Twitter", value: 87, color: "#1DA1F2" },
  { name: "YouTube", value: 56, color: "#FF0000" },
  { name: "Blogs", value: 43, color: "#FF6B35" },
];

export function ChartsSection() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card className="col-span-full lg:col-span-2">
        <CardHeader>
          <CardTitle>Rumeurs détectées par jour</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="rumors" stroke="hsl(var(--primary))" strokeWidth={2} name="Rumeurs" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Par plateforme</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Distribution des scores de crédibilité</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={credibilityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="hsl(var(--accent))" name="Nombre de publications" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
