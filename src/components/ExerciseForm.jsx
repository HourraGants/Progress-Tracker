import { useState } from "react";

function ExerciseForm({ onAddExercise }) {

    const [name, setName] = useState("");

    
    function handleSubmit(event) {
      event.preventDefault();

      const newExercise = {
        id: crypto.randomUUID(),
        name: name,
        performances: [],
      };
      

    onAddExercise(newExercise);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Exercice"
        value={name}
        onChange={(event) =>
          setName(event.target.value)
        }
      />

      <button type="submit">
        Enregistrer
      </button>
    </form>
  );
}


export default ExerciseForm;