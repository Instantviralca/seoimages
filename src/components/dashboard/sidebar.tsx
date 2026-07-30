import {BarChart3, CreditCard, FolderKanban, LayoutDashboard, Settings} from "lucide-react";
import {useTranslations} from "next-intl";
import {Link} from "@/i18n/navigation";

const items = [
  ["dashboard", LayoutDashboard, "/dashboard"],
  ["projects", FolderKanban, "/dashboard#projects"],
  ["usage", BarChart3, "/dashboard#usage"],
  ["billing", CreditCard, "/dashboard#billing"],
  ["settings", Settings, "/dashboard#settings"],
] as const;

export function Sidebar() {
  const t = useTranslations("navigation");
  const common = useTranslations("common");

  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-e border-[var(--border)] bg-white p-5 lg:block">
      <Link href="/dashboard" className="mb-8 flex items-center gap-3 font-semibold">
        <span className="grid size-10 place-items-center rounded-xl bg-[var(--accent)] text-white">SI</span>
        <span>{common("brand")}</span>
      </Link>
      <nav className="space-y-1" aria-label="Dashboard">
        {items.map(([key, Icon, href], index) => (
          <Link
            key={key}
            href={href}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${index === 0 ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-[var(--muted)] hover:bg-gray-50"}`}
          >
            <Icon className="size-4" aria-hidden="true" />
            <span>{t(key)}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
