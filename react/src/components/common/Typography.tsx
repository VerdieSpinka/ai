
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  variant: "h1" | "h2" | "h3" | "h4" | "p" | "lead" | "large" | "small" | "muted";
  className?: string;
}

export function Typography({ children, variant, className }: TypographyProps) {
  const getVariantClass = () => {
    switch (variant) {
      case "h1":
        return "text-4xl font-extrabold tracking-tight lg:text-5xl";
      case "h2":
        return "text-3xl font-semibold tracking-tight";
      case "h3":
        return "text-2xl font-semibold tracking-tight";
      case "h4":
        return "text-xl font-semibold tracking-tight";
      case "p":
        return "leading-7";
      case "lead":
        return "text-xl text-muted-foreground";
      case "large":
        return "text-lg font-semibold";
      case "small":
        return "text-sm font-medium leading-none";
      case "muted":
        return "text-sm text-muted-foreground";
      default:
        return "";
    }
  };

  const Tag = variant.startsWith("h") ? variant : "p";

  return <Tag className={cn(getVariantClass(), className)}>{children}</Tag>;
}
