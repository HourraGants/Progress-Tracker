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
    });
  }

  function handleDeleteExercise(exerciseId) {
    setExercises((prevExercises) => {
      return prevExercises.filter((exercise) => {
        return exercise.id !== exerciseId;
      });
    });
  }

  function handleDeletePerformance(exerciseId, performanceId) {
    setExercises((prevExercises) => {
      return prevExercises.map((exercise) => {
        if (exercise.id === exerciseId) {
          return {
            ...exercise,
            performances: exercise.performances.filter((performance) => {
              return performance.id !== performanceId;
          })}
        } else {
          return exercise;
        }
      });
    });
  }

  function handleUpdateExercise(exerciseId, newName) {
    setExercises((prevExercises) => {
      return prevExercises.map((exercise) => {
        if (exercise.id === exerciseId) {
          return {
            ...exercise,
            name: newName,
          };
        } else {
          return exercise;
        }
      });
    });
  }

  function handleUpdatePerformance(exerciseId, performanceId, updatedPerformance) {
    setExercises((prevExercises) => {
      return prevExercises.map((exercise) => {
        if (exercise.id === exerciseId) {
          return {
            ...exercise,
            performances: exercise.performances.map((performance) => {
              if (performance.id === performanceId) {
                return {
                  ...performance,
                  date: updatedPerformance.date,
                  weight: updatedPerformance.weight,
                  reps: updatedPerformance.reps,
                };
              } else {
                return performance;
              }
            })
          }
        } else {
          return exercise;
        }
      })
    })
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage exercises={exercises} onAddExercise={handleAddExercise} />} />

      <Route
        path="/exercises/:exerciseId"
        element={<ExerciseDetailPage exercises={exercises} onAddPerformance={handleAddPerformance} onDeleteExercise={handleDeleteExercise} onDeletePerformance={handleDeletePerformance} onUpdateExercise={handleUpdateExercise} onUpdatePerformance={handleUpdatePerformance}/>}
      />
    </Routes>
  );
}

export default App;