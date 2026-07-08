import { auth } from "@/auth";
import { Users } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

export default async function FootfallPage() {
  const session = await auth();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Patient Footfall</h1>
        <p className="text-muted-foreground mt-2">
          Track and analyze patient visits and registration volume across your facility.
        </p>
      </div>

      <div className="mt-8">
        <EmptyState 
          icon={Users}
          title="No registration data yet"
          description="Patient registration and footfall data will appear here once new patients are processed through the front desk."
        />
      </div>
    </div>
  );
}
