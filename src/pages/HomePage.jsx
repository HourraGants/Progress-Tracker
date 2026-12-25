import { useState } from "react";
import ExerciseCard from "../components/ExerciseCard";
import ExerciseForm from "../components/ExerciseForm";

function HomePage({ exercises, onAddExercise }) {

  const [showForm, setShowForm] = useState(false);

  function handleAddExercise(newExercise) {
    onAddExercise(newExercise);
    setShowForm(false);
  }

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
        <div className="mt-8">
          <button className="rounded-xl bg-slate-900 px-4 py-2 text-white" onClick={() => setShowForm(!showForm)}>
            Ajouter un exercice
          </button>
        </div>

        {showForm && <ExerciseForm onAddExercise={handleAddExercise} onCancel={() => setShowForm(false)}/>}

      </div>
    </main>
  );
}

export default HomePage;