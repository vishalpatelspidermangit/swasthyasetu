"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, Bed, PackageOpen, ClipboardList, TestTube2 } from "lucide-react";

const navItems = [
  { name: "Overview", href: "/en/dashboard", icon: LayoutDashboard },
  { name: "Footfall", href: "/en/dashboard/footfall", icon: Users },
  { name: "Bed Management", href: "/en/dashboard/beds", icon: Bed },
  { name: "Stock & Inventory", href: "/en/dashboard/stock", icon: PackageOpen },
  { name: "Attendance", href: "/en/dashboard/attendance", icon: ClipboardList },
  { name: "Lab Tests", href: "/en/dashboard/tests", icon: TestTube2 },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <nav className="w-64 border-r border-border bg-card hidden md:block min-h-[calc(100vh-4rem)] p-4">
      <div className="space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-all",
                isActive
                  ? "bg-primary/10 text-primary border-l-4 border-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground border-l-4 border-transparent"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
