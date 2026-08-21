import { useEffect, useState, type FormEvent } from "react";
import { CalendarDays, Plus, RefreshCw, Search } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import ErrorMessage from "../components/common/ErrorMessage";
import LoadingSpinner from "../components/common/LoadingSpinner";
import Modal from "../components/common/Modal";
import { getApiErrorMessage } from "../services/api";
import { placementDriveService } from "../services/placementDriveService";
import type { PlacementDrive, PlacementDriveInput } from "../types";

const emptyForm: PlacementDriveInput = {
  companyName: "",
  driveDate: "",
  jobRole: "",
  eligibilityCGPA: 0,
  location: "",
};

export default function PlacementDrives() {
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<PlacementDriveInput>(emptyForm);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setDrives(await placementDriveService.getAll());
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = drives.filter((drive) =>
    `${drive.companyName} ${drive.jobRole} ${drive.location} ${drive.driveDate}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.companyName.trim() ||
      !form.driveDate.trim() ||
      !form.jobRole.trim() ||
      !form.location.trim() ||
      form.eligibilityCGPA < 0 ||
      form.eligibilityCGPA > 10
    ) {
      setError("Enter all drive details and an eligibility CGPA from 0 to 10.");
      return;
    }

    setSaving(true);
    setError("");
    setFeedback("");

    try {
      await placementDriveService.create(form);
      setForm(emptyForm);
      setOpen(false);
      setFeedback("Placement drive added successfully.");
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <section className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="mb-1 text-sm font-medium text-indigo-600">Management</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Placement Drives</h1>
          <p className="mt-2 text-sm text-slate-500">Track scheduled recruitment drives and eligibility details.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => {
              setError("");
              setFeedback("");
              setOpen(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white"
          >
            <Plus size={18} />
            Add Drive
          </button>
        </div>
      </section>

      {feedback && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {feedback}
          <button type="button" className="ml-3 underline" onClick={() => setFeedback("")}>
            Dismiss
          </button>
        </div>
      )}
      {error && (
        <div className="mb-4">
          <ErrorMessage message={error} onRetry={() => void load()} />
        </div>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <div className="relative w-full md:max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search drives, companies or locations"
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading placement drives..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<CalendarDays size={40} />}
            title="No placement drives found"
            description={drives.length ? "Try a different search." : "Add a drive to begin."}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left">
              <thead className="bg-slate-50">
                <tr>
                  {["Company", "Drive Date", "Job Role", "Eligibility CGPA", "Location"].map((heading) => (
                    <th key={heading} className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((drive) => (
                  <tr key={drive.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold">{drive.companyName}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{drive.driveDate}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{drive.jobRole}</td>
                    <td className="px-5 py-4 text-sm font-semibold">{drive.eligibilityCGPA.toFixed(1)}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{drive.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">
          {filtered.length} of {drives.length} placement drives
        </div>
      </section>

      {open && (
        <Modal title="Add Placement Drive" description="Create a drive record in the backend." onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="grid gap-4 p-5 sm:grid-cols-2">
            {(["companyName", "driveDate", "jobRole", "location"] as const).map((field) => (
              <label key={field} className="text-sm font-medium">
                {field === "companyName" ? "Company Name" : field === "driveDate" ? "Drive Date" : field === "jobRole" ? "Job Role" : "Location"}
                <input
                  required
                  type={field === "driveDate" ? "date" : "text"}
                  value={form[field]}
                  onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 font-normal outline-none focus:border-indigo-500"
                />
              </label>
            ))}
            <label className="text-sm font-medium">
              Eligibility CGPA
              <input
                required
                type="number"
                min="0"
                max="10"
                step="0.1"
                value={form.eligibilityCGPA}
                onChange={(event) => setForm({ ...form, eligibilityCGPA: Number(event.target.value) })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 font-normal outline-none focus:border-indigo-500"
              />
            </label>
            <div className="flex justify-end gap-3 pt-3 sm:col-span-2">
              <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm">
                Cancel
              </button>
              <button disabled={saving} type="submit" className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm text-white disabled:opacity-60">
                {saving ? "Saving..." : "Add Drive"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </main>
  );
}
