import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/public/container";

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-16 lg:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}
