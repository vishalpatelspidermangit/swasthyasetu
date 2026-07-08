import { auth } from "@/auth";
import { TestTube2 } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

export default async function TestsPage() {
  const session = await auth();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Lab Tests & Diagnostics</h1>
        <p className="text-muted-foreground mt-2">
          Review pending diagnostics and completed laboratory test results.
        </p>
      </div>

      <div className="mt-8">
        <EmptyState 
          icon={TestTube2}
          title="No lab tests ordered"
          description="There are currently no active or completed diagnostic tests for any registered patients."
          actionLabel="Order New Test"
        />
      </div>
    </div>
  );
}
