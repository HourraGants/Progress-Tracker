import { Link } from "react-router";
import { sortPerformances } from "../utils/sortPerformances";

function ExerciseCard({ exercise }) {
  const lastPerformance = sortPerformances(exercise.performances)[0];

  return (
    <Link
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
}

export default ExerciseCard;