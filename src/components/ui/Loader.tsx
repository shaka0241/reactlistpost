// Declara el texto opcional que puede acompañar al indicador de carga.
interface LoaderProps {
  message?: string;
}

// Presenta un indicador animado y un mensaje mientras una tarea está en curso.
export function Loader({ message = "Cargando información..." }: LoaderProps) {
  // role y aria-live permiten anunciar el estado de carga a lectores de pantalla.
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-10 text-slate-600 shadow-xs"
    >
      {/* Círculo animado que funciona como indicador visual de espera. */}
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      {/* Muestra el texto recibido o el mensaje predeterminado. */}
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
