import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
};

/** Consistent page width + safe-area padding on all breakpoints */
export function PageContainer({ children, className, as: Tag = "div" }: PageContainerProps) {
  return <Tag className={cn("container-narrow w-full", className)}>{children}</Tag>;
}
