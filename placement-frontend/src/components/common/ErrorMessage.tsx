export default function ErrorMessage({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">{message}{onRetry && <button onClick={onRetry} className="ml-3 font-semibold underline">Try again</button>}</div>;
}
