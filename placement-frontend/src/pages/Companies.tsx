import { useEffect, useState, type FormEvent } from "react";
import { Building2, Plus, RefreshCw, Search } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import ErrorMessage from "../components/common/ErrorMessage";
import LoadingSpinner from "../components/common/LoadingSpinner";
import Modal from "../components/common/Modal";
import { getApiErrorMessage } from "../services/api";
import { companyService } from "../services/companyService";
import type { Company, CompanyInput } from "../types";

const emptyForm: CompanyInput = {
  name: "",
  email: "",
  location: "",
  packageOffered: 0,
  jobRole: "",
};

export default function Companies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<CompanyInput>(emptyForm);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setCompanies(await companyService.getAll());
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = companies.filter((company) =>
    `${company.name} ${company.email} ${company.location} ${company.jobRole}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.location.trim() ||
      !form.jobRole.trim() ||
      form.packageOffered < 0
    ) {
      setError("Enter the company name, email, location, job role, and a valid package.");
      return;
    }

    setSaving(true);
    setError("");
    setFeedback("");

    try {
      await companyService.create(form);
      setForm(emptyForm);
      setOpen(false);
      setFeedback("Company added successfully.");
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
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Companies</h1>
          <p className="mt-2 text-sm text-slate-500">Manage organizations participating in campus recruitment.</p>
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
            Add Company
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
              placeholder="Search companies, roles or locations"
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading companies..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<Building2 size={40} />}
            title="No companies found"
            description={companies.length ? "Try a different search." : "Add a company to begin."}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-slate-50">
                <tr>
                  {["Company", "Email", "Location", "Job Role", "Package Offered"].map((heading) => (
                    <th key={heading} className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((company) => (
                  <tr key={company.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold">{company.name}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{company.email}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{company.location}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{company.jobRole}</td>
                    <td className="px-5 py-4 text-sm font-semibold text-indigo-600">{company.packageOffered}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">
          {filtered.length} of {companies.length} companies
        </div>
      </section>

      {open && (
        <Modal title="Add Company" description="Create a company record in the backend." onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="grid gap-4 p-5 sm:grid-cols-2">
            {(["name", "email", "location", "jobRole"] as const).map((field) => (
              <label key={field} className="text-sm font-medium">
                {field === "jobRole" ? "Job Role" : field.charAt(0).toUpperCase() + field.slice(1)}
                <input
                  required
                  type={field === "email" ? "email" : "text"}
                  value={form[field]}
                  onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 font-normal outline-none focus:border-indigo-500"
                />
              </label>
            ))}
            <label className="text-sm font-medium">
              Package Offered
              <input
                required
                type="number"
                min="0"
                step="0.1"
                value={form.packageOffered}
                onChange={(event) => setForm({ ...form, packageOffered: Number(event.target.value) })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 font-normal outline-none focus:border-indigo-500"
              />
            </label>
            <div className="flex justify-end gap-3 pt-3 sm:col-span-2">
              <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm">
                Cancel
              </button>
              <button disabled={saving} type="submit" className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm text-white disabled:opacity-60">
                {saving ? "Saving..." : "Add Company"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </main>
  );
}
