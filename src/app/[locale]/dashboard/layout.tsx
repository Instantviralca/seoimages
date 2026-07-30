import {MobileNav} from "@/components/dashboard/mobile-nav";
import {Sidebar} from "@/components/dashboard/sidebar";

export default function DashboardLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <div className="min-h-screen lg:flex"><Sidebar /><div className="min-w-0 flex-1"><MobileNav />{children}</div></div>;
}
