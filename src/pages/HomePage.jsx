import { Link } from "react-router";
import { exercises } from "../data/exercices";

function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Mes exercices
          </h1>

          <p className="mt-2 text-slate-600">
            Suivez votre progression au fil du temps.
          </p>
        </div>

        <div className="space-y-4">
          {exercises.map((exercise) => {
            const lastPerformance = exercise.performances[0];

            return (
            <Link
              key={exercise.id}
              to={`/exercises/${exercise.id}`}
              className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {exercise.name}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Dernière performance
              </p>

              {lastPerformance ? (
                <p className="font-medium text-slate-800">
                  {lastPerformance.weight} kg × {lastPerformance.reps} répétitions
                </p>
              ) : (
                <p className="font-medium text-slate-500">
                  Aucune performance
                </p>
              )}
            </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default HomePage;