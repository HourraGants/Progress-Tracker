import { Link, useParams } from "react-router";
import { exercises } from "../data/exercices";

function ExerciseDetailPage() {
  const { exerciseId } = useParams();

  const exercise = exercises.find(
    (item) => item.id === exerciseId
  );

  if (!exercise) {
    return (
      <main className="min-h-screen bg-slate-100 p-6">
        <p>Exercice introuvable</p>

        <Link to="/" className="text-blue-600 hover:underline">
          Retour
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Retour aux exercices
        </Link>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            {exercise.name}
          </h1>

          <p className="mt-2 text-slate-600">
            Historique et progression de l'exercice
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Historique
          </h2>

          <div className="mt-4 space-y-3">
            {exercise.performances.length > 0 ? (
              exercise.performances.map((performance) => (
                <div
                  key={performance.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {performance.weight} kg × {performance.reps} répétitions
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {performance.date}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="font-medium text-slate-500">
                Aucune performance enregistrée.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default ExerciseDetailPage;