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

        <Link to="/" className="text-blue-600 hober:underline">
          Retour
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-3x1">
        <Link
          to="/"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Retour aux exercices
        </Link>

        <section className="mt-6 rounded-2x1 border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            {exercise.name}
          </h1>

          <p className="mt-2 text-slate-600">
            Historique et progression de l'exercise
          </p>
        </section>
      </div>
    </main>
  );
}

export default ExerciseDetailPage;