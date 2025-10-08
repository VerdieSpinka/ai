
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PageLayout({ children, className }: PageLayoutProps) {
  return (
    <div className={cn("flex flex-col min-h-screen", className)}>
      <main className="flex-1">{children}</main>
    </div>
  );
}
