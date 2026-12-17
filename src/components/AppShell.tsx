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
        <div className="mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)] items-center gap-1 px-3 py-3 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] md:gap-2 md:px-4 md:pl-[max(1rem,env(safe-area-inset-left))] md:pr-[max(1rem,env(safe-area-inset-right))] sm:py-3.5">
          <Link
            to="/"
            className="flex min-h-12 shrink-0 items-center gap-1 whitespace-nowrap md:gap-2"
          >
            <Radio className="size-5 shrink-0 text-primary min-[360px]:size-6" aria-hidden />
            <span className="text-sm font-bold uppercase min-[360px]:text-base md:tracking-wide">
              {t("app.name")}
            </span>
          </Link>
          <nav
            aria-label={t("nav.main")}
            className="flex min-w-0 items-center justify-self-end py-1 md:gap-1 md:p-1"
          >
            <InstallButton />
            <Link
              to="/vessels"
              aria-label={t("nav.vessels")}
              className="flex min-h-12 min-w-8 shrink-0 items-center justify-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:min-w-12 md:px-3"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              <Ship className="size-4" aria-hidden />
              <span className="hidden md:inline">{t("nav.vessels")}</span>
            </Link>
            <Link
              to="/guide"
              aria-label={t("nav.guide")}
              className="flex min-h-12 min-w-8 shrink-0 items-center justify-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:min-w-12 md:px-3"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              <BookOpen className="size-4" aria-hidden />
              <span className="hidden md:inline">{t("nav.guide")}</span>
            </Link>
            <Link
              to="/settings"
              aria-label={t("nav.settings")}
              className="flex min-h-12 min-w-8 shrink-0 items-center justify-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:min-w-12 md:px-3"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              <SettingsIcon className="size-4" aria-hidden />
              <span className="hidden md:inline">{t("nav.settings")}</span>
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
