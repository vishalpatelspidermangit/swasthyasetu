import { auth } from "@/auth";
import { PackageOpen } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

export default async function StockPage() {
  const session = await auth();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Inventory & Stock</h1>
        <p className="text-muted-foreground mt-2">
          Manage your facility's medical supplies and monitor critical shortages.
        </p>
      </div>

      <div className="mt-8">
        <EmptyState 
          icon={PackageOpen}
          title="No inventory records found"
          description="It looks like you haven't added any medical stock to the system yet. Start tracking your supplies by adding a new item."
          actionLabel="Add New Item"
        />
      </div>
    </div>
  );
}
