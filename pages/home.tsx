export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <header className="w-full max-w-2xl mb-6 flex justify-between items-center">
        <h1 className="text-xl font-semibold">ProporciMate</h1>
        <span className="text-xs text-slate-500">
          Emir – Proporcionalidad, razón y porcentaje
        </span>
      </header>

      <section className="w-full max-w-2xl bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold mb-2">
          ¿Qué quieres practicar hoy?
        </h2>

        <div className="grid gap-3 sm:grid-cols-3">
          <button className="rounded-xl border border-slate-200 p-4 text-left hover:shadow">
            <h3 className="font-medium">Porcentajes</h3>
            <p className="text-xs text-slate-500">
              Descuentos, propinas, aumentos, etc.
            </p>
          </button>

          <button className="rounded-xl border border-slate-200 p-4 text-left hover:shadow">
            <h3 className="font-medium">Razones</h3>
            <p className="text-xs text-slate-500">
              Comparación entre cantidades.
            </p>
          </button>

          <button className="rounded-xl border border-slate-200 p-4 text-left hover:shadow">
            <h3 className="font-medium">Proporcionalidad</h3>
            <p className="text-xs text-slate-500">
              Problemas de variación directa.
            </p>
          </button>
        </div>

        <div className="mt-4 text-sm text-slate-600">
          <p>
            La app guardará tu progreso y te permitirá practicar incluso sin
            conexión.
          </p>
        </div>
      </section>
    </main>
  );
}
