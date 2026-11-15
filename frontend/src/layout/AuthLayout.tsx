import type { ReactNode } from "react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent-soft via-canvas to-canvas dark:from-accent-soft/40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rounded-full bg-star/10 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md animate-fade-up">
        <div className="mb-10 text-center">
          <p className="font-display text-4xl text-ink sm:text-5xl">Clarity</p>
          <h1 className="mt-6 font-display text-2xl text-ink sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface/90 p-6 shadow-soft backdrop-blur-sm sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
