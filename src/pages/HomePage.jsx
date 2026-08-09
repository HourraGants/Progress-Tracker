import { exercises } from "../data/exercices";
import ExerciseCard from "../components/ExerciseCard";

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
          {exercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default HomePage;