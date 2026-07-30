import {FolderKanban, HardDriveDownload, Images, Plus} from "lucide-react";
import {getTranslations} from "next-intl/server";
import {LanguageSwitcher} from "@/components/dashboard/language-switcher";

export default async function DashboardPage() {
  const t = await getTranslations("dashboard");
  const auth = await getTranslations("auth");
  const stats = [
    [t("imagesProcessed"), "0", Images],
    [t("storageSaved"), "0 MB", HardDriveDownload],
    [t("activeProjects"), "0", FolderKanban],
  ] as const;

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div><h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("welcome")}</h1><p className="mt-2 max-w-2xl text-[var(--muted)]">{t("subtitle")}</p></div>
        <LanguageSwitcher />
      </header>
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{auth("pending")}</div>
      <section className="grid gap-4 md:grid-cols-3">
        {stats.map(([label, value, Icon]) => <article key={label} className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm"><div className="mb-5 flex items-center justify-between"><span className="text-sm text-[var(--muted)]">{label}</span><Icon className="size-5 text-[var(--accent)]" /></div><strong className="text-2xl">{value}</strong></article>)}
      </section>
      <section id="projects" className="mt-6 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
        <div className="mb-10 flex items-center justify-between"><h2 className="font-semibold">{t("emptyTitle")}</h2><button disabled className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white opacity-60"><Plus className="size-4" />{t("newProject")}</button></div>
        <div className="grid min-h-52 place-items-center rounded-xl border border-dashed border-[var(--border)] bg-gray-50 p-8 text-center"><div><span className="mx-auto mb-4 grid size-12 place-items-center rounded-xl bg-white shadow-sm"><FolderKanban className="size-5 text-[var(--accent)]" /></span><h3 className="font-medium">{t("emptyTitle")}</h3><p className="mt-2 text-sm text-[var(--muted)]">{t("emptyText")}</p></div></div>
      </section>
    </main>
  );
}
