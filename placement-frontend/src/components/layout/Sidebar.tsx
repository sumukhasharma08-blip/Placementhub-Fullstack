import {
  BarChart3,
  Building2,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  ["/", "Dashboard", LayoutDashboard],
  ["/students", "Students", Users],
  ["/companies", "Companies", Building2],
  ["/placement-drives", "Placement Drives", CalendarDays],
  ["/reports", "Reports", BarChart3],
] as const;

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!profileMenuOpen) return;

    const handleOutsidePointer = (event: PointerEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileMenuOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [profileMenuOpen]);

  const closeProfileMenu = () => setProfileMenuOpen(false);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 lg:hidden ${open ? "block" : "hidden"}`}
        onClick={onClose}
      />
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col overflow-y-auto overscroll-contain bg-slate-950 text-white transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <Link to="/" onClick={onClose} className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500">
              <GraduationCap size={23} />
            </div>
            <div>
              <h1 className="text-lg font-bold">PlacementHub</h1>
              <p className="text-xs text-slate-400">Placement Management</p>
            </div>
          </Link>
          <button type="button" className="lg:hidden" onClick={onClose} aria-label="Close navigation">
            <X size={20} />
          </button>
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Main menu</p>
          <div className="space-y-1">
            {links.map(([to, label, Icon]) => (
              <NavLink
                end={to === "/"}
                to={to}
                onClick={onClose}
                key={to}
                className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${isActive ? "bg-indigo-500 text-white shadow-lg shadow-indigo-950/30" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon size={19} />
                {label}
              </NavLink>
            ))}
          </div>

          <p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">System</p>
          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${isActive ? "bg-indigo-500 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
          >
            <Settings size={19} />
            Settings
          </NavLink>
        </nav>

        <div ref={profileRef} className="relative border-t border-white/10 p-4">
          {profileMenuOpen && (
            <div className="absolute bottom-full left-4 right-4 mb-2 overflow-hidden rounded-xl border border-white/10 bg-slate-900 p-1 shadow-xl">
              <button
                type="button"
                onClick={() => {
                  setProfileMessage("Administrator profile");
                  closeProfileMenu();
                }}
                className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-200 hover:bg-white/10"
              >
                Admin Profile
              </button>
              <Link
                to="/settings"
                onClick={() => {
                  setProfileMessage("");
                  closeProfileMenu();
                  onClose();
                }}
                className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
              >
                Account Settings
              </Link>
              <Link
                to="/"
                onClick={() => {
                  setProfileMessage("");
                  closeProfileMenu();
                  onClose();
                }}
                className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
              >
                Logout
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
            aria-expanded={profileMenuOpen}
            aria-haspopup="menu"
            className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-white/10"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 font-semibold">A</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Administrator</p>
              <p className="truncate text-xs text-slate-400">{profileMessage || "Placement Cell"}</p>
            </div>
            <LogOut size={17} className="text-slate-500" />
          </button>
        </div>
      </aside>
    </>
  );
}
