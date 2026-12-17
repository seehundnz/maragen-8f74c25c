import { Link } from "@tanstack/react-router";
import { Radio, Ship, Settings as SettingsIcon, BookOpen } from "lucide-react";
import type { ReactNode } from "react";

import { useT } from "@/lib/i18n";
import { InstallButton } from "@/components/InstallButton";
import { ThemeToggle } from "@/components/ThemeToggle";

export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useT();
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background pt-[calc(env(safe-area-inset-top)+0.5rem)]">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-3 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:py-3.5">
          <Link to="/" className="flex min-h-12 items-center gap-2">
            <Radio className="size-5 text-primary" aria-hidden />
            <span className="text-sm font-bold tracking-[0.2em] uppercase">{t("app.name")}</span>
          </Link>
          <nav aria-label={t("nav.main")} className="flex flex-wrap items-center gap-1">
            <InstallButton />
            <Link
              to="/vessels"
              aria-label={t("nav.vessels")}
              className="flex min-h-12 min-w-12 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              <Ship className="size-4" aria-hidden />
              <span className="hidden sm:inline">{t("nav.vessels")}</span>
            </Link>
            <Link
              to="/guide"
              aria-label={t("nav.guide")}
              className="flex min-h-12 min-w-12 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              <BookOpen className="size-4" aria-hidden />
              <span className="hidden sm:inline">{t("nav.guide")}</span>
            </Link>
            <Link
              to="/settings"
              aria-label={t("nav.settings")}
              className="flex min-h-12 min-w-12 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              <SettingsIcon className="size-4" aria-hidden />
              <span className="hidden sm:inline">{t("nav.settings")}</span>
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 pt-4 pb-32 sm:pb-24">
        {children}
        <footer className="mt-8 text-center text-xs text-muted-foreground">
          <Link to="/privacy" className="underline-offset-4 hover:underline">
            {t("nav.privacy")}
          </Link>
          <span aria-hidden>·</span>
          <Link to="/terms" className="underline-offset-4 hover:underline">
            {t("nav.terms")}
          </Link>
        </footer>
      </main>
    </div>
  );
}
