import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PatientTrendChart } from "@/components/dashboard/patient-trend-chart";
import { auth } from "@/auth";
import { Users, Bed, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back, <span className="font-medium text-foreground">{session?.user?.name || "User"}</span>. Here is what's happening at your facility today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Users className="w-16 h-16 text-primary" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Patient Footfall (Today)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-foreground">142</span>
            </div>
            <div className="flex items-center text-sm text-success mt-2 font-medium">
              <TrendingUp className="w-4 h-4 mr-1" />
              +12% from yesterday
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Bed className="w-16 h-16 text-warning" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Bed Availability</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-foreground">18</span>
              <span className="text-lg text-muted-foreground font-medium">/ 50</span>
            </div>
            <div className="flex items-center text-sm text-warning mt-2 font-medium">
              <TrendingDown className="w-4 h-4 mr-1" />
              Nearing capacity
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <AlertTriangle className="w-16 h-16 text-destructive" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Critical Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-foreground">3</span>
            </div>
            <div className="flex gap-2 mt-3">
              <Badge variant="destructive" showDot>Paracetamol</Badge>
              <Badge variant="destructive" showDot>Amoxicillin</Badge>
              <Badge variant="destructive" showDot>ORS</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 mt-8">
        <PatientTrendChart />
      </div>
    </div>
  );
}
