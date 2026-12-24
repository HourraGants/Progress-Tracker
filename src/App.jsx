import { Route, Routes } from "react-router";
import { useState } from "react";
import { useEffect } from "react";
import HomePage from "./pages/HomePage";
import ExerciseDetailPage from "./pages/ExerciseDetailPage";
import { exercises as initialExercises } from "./data/exercises";

function App() {

  const [exercises, setExercises] = useState(() => {
    try {
      const savedExercises = localStorage.getItem(
        "progress-tracker-exercises"
      );
      if (savedExercises !== null) {
        return JSON.parse(savedExercises);
      } else {
        return initialExercises;
      }
    } catch (error) {
      console.error("Impossible de récupérer les données", error);
      return initialExercises;
    };
  });

  useEffect(() => {
  try {
    localStorage.setItem(
      "progress-tracker-exercises",
      JSON.stringify(exercises)
    );
  } catch (error) {
    console.error("Impossible d'enregistrer les données", error);
  }
}, [exercises]);

  function handleAddPerformance(exerciseId, newPerformance) {
    setExercises((prevExercises) =>
    prevExercises.map((exercise) => {
      if (exercise.id === exerciseId) {
        return {
          ...exercise,
          performances: [
          newPerformance,
          ...exercise.performances,
          ],
        };
      } else {
        return exercise;
      }
      })
    );
  };

  function handleAddExercise(newExercise) {
    setExercises((prevExercises) => {
      return [...prevExercises, newExercise];
    })
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage exercises={exercises} onAddExercise={handleAddExercise} />} />

      <Route
        path="/exercises/:exerciseId"
        element={<ExerciseDetailPage exercises={exercises} onAddPerformance={handleAddPerformance} />}
      />
    </Routes>
  );
}

export default App;