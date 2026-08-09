import { Link, useParams } from "react-router";
import { exercises } from "../data/exercices";
import PerformanceForm from "../components/PerformanceForm";
import { useState } from "react";

function ExerciseDetailPage() {
  const { exerciseId } = useParams();

  const exercise = exercises.find(
    (item) => item.id === exerciseId
  );

  const [performances, setPerformances] = useState(
    exercise.performances
  );

  const [showForm, setShowForm] = useState(false);

  function handleAddPerformance(newPerformance) {
    setPerformances([
      newPerformance,
      ...performances,
    ]);
  }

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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                {exercise.name}
              </h1>

              <p className="mt-2 text-slate-600">
                Historique et progression de l'exercice
              </p>
            </div>

            <button className="rounded-xl bg-slate-900 px-4 py-2 text-white" onClick={() => setShowForm(!showForm)}>
              Ajouter une performance
            </button>
          </div>
        </section>

        {showForm && <PerformanceForm onAddPerformance={handleAddPerformance} />}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Historique
          </h2>

          <div className="mt-4 space-y-3">
            {performances.length > 0 ? (
              performances.map((performance) => (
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