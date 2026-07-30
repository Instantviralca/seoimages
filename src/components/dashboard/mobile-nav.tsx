import {Menu} from "lucide-react";
import {useTranslations} from "next-intl";

export function MobileNav() {
  const common = useTranslations("common");
  return (
    <div className="flex items-center justify-between border-b border-[var(--border)] bg-white px-4 py-3 lg:hidden">
      <div className="flex items-center gap-2 font-semibold"><span className="grid size-9 place-items-center rounded-lg bg-[var(--accent)] text-white">SI</span>{common("brand")}</div>
      <button className="rounded-lg border border-[var(--border)] p-2" aria-label="Open navigation"><Menu className="size-5" /></button>
    </div>
  );
}
