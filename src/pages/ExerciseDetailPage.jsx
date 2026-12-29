import { Link, useParams, useNavigate } from "react-router";
import { useState } from "react";
import PerformanceForm from "../components/PerformanceForm";
import ExerciseForm from "../components/ExerciseForm";
import { sortPerformances } from "../utils/sortPerformances";
import ProgressChart from "../components/ProgressChart";

function ExerciseDetailPage({ exercises, onAddPerformance, onDeleteExercise, onDeletePerformance, onUpdateExercise, onUpdatePerformance }) {
  const { exerciseId } = useParams();
  const navigate = useNavigate();

  const exercise = exercises.find(
    (item) => item.id === exerciseId
  );

  const [showForm, setShowForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingPerformance, setEditingPerformance] = useState(null);

  function handleAddPerformance(newPerformance) {
    onAddPerformance(exerciseId, newPerformance);
    setShowForm(false);
  }

  function handleDeleteExercise() {
    const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer ${exercise.name} et toutes ses performances ?`)
    if (confirmDelete) {
      onDeleteExercise(exerciseId);
      navigate("/")
    };
  }

  function handleDeletePerformance(performanceId) {
    const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer cette performance ?`)
    if (confirmDelete) {
      onDeletePerformance(exerciseId, performanceId);
    }
  }

  function handleUpdateExercise(newName) {
    onUpdateExercise(exerciseId, newName);
    setShowEditForm(false);
  }

  function handleUpdatePerformance(updatedPerformance) {
    onUpdatePerformance(
      exerciseId,editingPerformance.id,
      updatedPerformance
    );

    setEditingPerformance(null);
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

  const performances = sortPerformances(exercise.performances);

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

            <button className="rounded-xl bg-slate-900 px-4 py-2 text-white" onClick={() => {setShowForm(!showForm); setShowEditForm(false); setEditingPerformance(null);}}>
              Ajouter une performance
            </button>
            <button className="rounded-xl bg-slate-900 px-4 py-2 text-white" onClick={handleDeleteExercise}>
              Supprimer l'exercice
            </button>
            <button
              onClick={() => {setShowEditForm(!showEditForm); setShowForm(false); setEditingPerformance(null);}}
            >
              Modifier l'exercice
            </button>
          </div>
        </section>

        {showForm && <PerformanceForm onAddPerformance={handleAddPerformance} onCancel={() => setShowForm(false)}/>}
        {showEditForm && (<ExerciseForm initialName={exercise.name} isEditing={true} onUpdateExercise={handleUpdateExercise} onCancel={() => setShowEditForm(false)}/>)}
        {editingPerformance && (<PerformanceForm key={editingPerformance.id} initialPerformance={editingPerformance} isEditing={true} onUpdatePerformance={handleUpdatePerformance} onCancel={() => setEditingPerformance(null)}/>)}
        
        {performances.length > 0 && (
          <section className="rounded-xl bg-white p-6">
            <ProgressChart performances={performances} />
          </section>
        )}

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
                  <button
                    onClick={() => handleDeletePerformance(performance.id)}
                  >
                    Supprimer
                  </button>

                  <button
                    onClick={() => {setEditingPerformance(performance); setShowForm(false); setShowEditForm(false);}}
                  >
                    Modifier
                  </button>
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