import { auth } from "@/auth";
import { ClipboardList } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

export default async function AttendancePage() {
  const session = await auth();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Staff Attendance</h1>
        <p className="text-muted-foreground mt-2">
          Monitor healthcare worker availability and attendance records.
        </p>
      </div>

      <div className="mt-8">
        <EmptyState 
          icon={ClipboardList}
          title="Attendance records empty"
          description="Staff attendance logs are currently unavailable. Ensure the biometric or manual logging system is connected."
        />
      </div>
    </div>
  );
}
