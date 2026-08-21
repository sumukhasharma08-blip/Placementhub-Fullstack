import type { ReactNode } from "react";

export default function StatCard({ title, value, description, icon }: { title: string; value: string; description: string; icon: ReactNode }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-slate-500">{title}</p><p className="mt-2 text-3xl font-bold tracking-tight">{value}</p></div><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">{icon}</div></div><p className="mt-4 text-xs text-slate-500">{description}</p></div>;
}
