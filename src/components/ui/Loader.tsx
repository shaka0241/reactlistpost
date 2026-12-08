interface LoaderProps {
  message?: string;
}

export function Loader({ message = 'Cargando información...' }: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-10 text-slate-600 shadow-xs"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
