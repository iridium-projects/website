import type { ReactNode } from "react";

export function Prose({ children }: { children: ReactNode }) {
  return (
    <article className="max-w-2xl space-y-8 text-sm leading-7 [&_h1]:text-3xl [&_h1]:leading-tight [&_h1]:font-semibold [&_h1]:tracking-tight [&_h2]:pt-4 [&_h2]:text-base [&_h2]:font-medium [&_h3]:pt-2 [&_h3]:text-sm [&_h3]:font-medium [&_p]:text-muted [&_li]:text-muted [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_code]:font-mono [&_code]:text-[0.92em] [&_code]:text-foreground">
      {children}
    </article>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre className="border-line overflow-x-auto rounded-lg border bg-black/30 p-4 font-mono text-sm leading-6 text-foreground">
      <code>{children}</code>
    </pre>
  );
}
