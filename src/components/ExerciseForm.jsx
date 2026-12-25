import { useState } from "react";

function ExerciseForm({ onAddExercise, onUpdateExercise, initialName = "", isEditing = false, onCancel }) {

    const [name, setName] = useState(initialName);

    
    function handleSubmit(event) {
      event.preventDefault();

      const trimmedName = name.trim();

      if (!trimmedName) {
        return;
      }

      if (isEditing) {
        onUpdateExercise(trimmedName);
      } else {

      const newExercise = {
        id: crypto.randomUUID(),
        name: trimmedName,
        performances: [],
      };

      onAddExercise(newExercise);
      setName("");
      }
      

    onAddExercise(newExercise);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Exercice"
        value={name}
        required
        onChange={(event) =>
          setName(event.target.value)
        }
      />

      <button type="submit">
        {isEditing ? "Modifier" : "Enregistrer"}
      </button>

      <button type="button" onClick={onCancel}>
        Annuler
      </button>
    </form>
  );
}


export default ExerciseForm;