import type { ReactNode } from "react";

export default function EmptyState({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return <div className="p-12 text-center text-slate-500"><div className="mx-auto w-fit text-slate-300">{icon}</div><p className="mt-3 font-semibold text-slate-700">{title}</p><p className="mt-1 text-sm">{description}</p></div>;
}
