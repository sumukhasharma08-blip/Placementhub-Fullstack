import { useEffect, useState, type ReactNode } from "react";
import { BarChart3, Building2, CalendarDays, GraduationCap, RefreshCw } from "lucide-react";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import { getApiErrorMessage } from "../services/api";
import { studentService } from "../services/studentService";
import { companyService } from "../services/companyService";
import { placementDriveService } from "../services/placementDriveService";
import type { Company, PlacementDrive, Student } from "../types";

interface ReportData {
  students: Student[];
  companies: Company[];
  drives: PlacementDrive[];
}

export default function Reports() {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [students, companies, drives] = await Promise.all([
        studentService.getAll(),
        companyService.getAll(),
        placementDriveService.getAll(),
      ]);
      setData({ students, companies, drives });
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  if (error) {
    return (
      <main className="p-4 sm:p-6 lg:p-8">
        <ErrorMessage message={error} onRetry={() => void load()} />
      </main>
    );
  }

  if (!data) {
    return (
      <main className="p-4 sm:p-6 lg:p-8">
        <LoadingSpinner label="Preparing reports..." />
      </main>
    );
  }

  const byDepartment = data.students.reduce<Record<string, number>>((counts, student) => {
    counts[student.department] = (counts[student.department] || 0) + 1;
    return counts;
  }, {});
  const byCompany = data.drives.reduce<Record<string, number>>((counts, drive) => {
    counts[drive.companyName] = (counts[drive.companyName] || 0) + 1;
    return counts;
  }, {});

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <section className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="mb-1 text-sm font-medium text-indigo-600">Insights</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Reports</h1>
          <p className="mt-2 text-sm text-slate-500">Summaries derived from the current placement records.</p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <ReportCard label="Students" value={data.students.length} icon={<GraduationCap size={21} />} />
        <ReportCard label="Companies" value={data.companies.length} icon={<Building2 size={21} />} />
        <ReportCard label="Placement Drives" value={data.drives.length} icon={<CalendarDays size={21} />} />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <ReportList title="Students by Department" values={byDepartment} />
        <ReportList title="Drives by Company" values={byCompany} />
      </section>

      <p className="mt-6 text-sm text-slate-500">
        Placement outcomes are unavailable because the backend does not store application status or placement results.
      </p>
    </main>
  );
}

function ReportCard({ label, value, icon }: { label: string; value: number; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-bold">{value}</p>
    </div>
  );
}

function ReportList({ title, values }: { title: string; values: Record<string, number> }) {
  const entries = Object.entries(values);
  const max = Math.max(...Object.values(values), 1);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <BarChart3 size={20} className="text-indigo-600" />
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {entries.length ? (
        <div className="mt-6 space-y-4">
          {entries.map(([label, value]) => (
            <div key={label}>
              <div className="mb-1 flex justify-between text-sm">
                <span>{label || "Not specified"}</span>
                <span className="font-semibold">{value}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-indigo-500" style={{ width: `${(value / max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-slate-500">No data available.</p>
      )}
    </div>
  );
}
