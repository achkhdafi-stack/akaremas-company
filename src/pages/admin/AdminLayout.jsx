import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Newspaper,
  FileText,
  BookOpen,
  Package,
  Gavel,
  Users,
  BadgeCheck,
  Trophy,
  Building2,
  Settings,
  LayoutDashboard,
  Layers,
  Menu,
  X,
} from "lucide-react";

const menuItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/news", label: "Berita", icon: Newspaper },
  { to: "/admin/articles", label: "Artikel", icon: FileText },
  { to: "/admin/journal", label: "Majalah", icon: BookOpen },
  { to: "/admin/products", label: "Produk", icon: Package },
  { to: "/admin/tenders", label: "Pengadaan", icon: Gavel },
  { to: "/admin/board-members", label: "Manajemen", icon: Users },
  { to: "/admin/certifications", label: "Sertifikasi", icon: BadgeCheck },
  { to: "/admin/awards", label: "Penghargaan", icon: Trophy },
  { to: "/admin/subsidiaries", label: "Anak Perusahaan", icon: Building2 },
  { to: "/admin/business-highlights", label: "Teknologi & Bisnis (Home)", icon: Layers },
];

// Isi sidebar dipisah jadi komponen sendiri supaya bisa dipakai ulang
// baik untuk versi desktop (statis) maupun versi mobile (drawer).
function SidebarContent({ onNavigate }) {
  return (
    <>
      <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-100 px-5">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded bg-red-600 text-sm font-black italic text-white">
            A
          </div>
          <span className="font-bold text-slate-800">Admin Panel</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-red-50 text-red-600"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-slate-100 p-3">
        <NavLink
          to="/admin/settings"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-red-50 text-red-600"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`
          }
        >
          <Settings className="h-4 w-4" />
          Pengaturan
        </NavLink>
      </div>
    </>
  );
}

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar DESKTOP - selalu terlihat, fixed, tidak ikut scroll */}
      <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <SidebarContent />
      </aside>

      {/* Sidebar MOBILE - drawer, muncul saat hamburger diklik */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-slate-900/50 transition-opacity lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-end px-3 pt-3">
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Tutup menu"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <SidebarContent onNavigate={() => setMobileOpen(false)} />
      </aside>

      {/* Konten - satu-satunya bagian yang scroll */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Topbar mobile - cuma muncul di layar kecil, isinya tombol buka sidebar */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-slate-100 bg-white px-4 lg:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Buka menu"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-red-600 text-xs font-black italic text-white">
              A
            </div>
            <span className="text-sm font-bold text-slate-800">Admin Panel</span>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}