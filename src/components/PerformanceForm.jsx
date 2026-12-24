import { useState } from "react";

function PerformanceForm({ onAddPerformance }) {

  const [formData, setFormData] = useState({
  date: "",
  weight: "",
  reps: "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    const newPerformance = {
      id: crypto.randomUUID(),
      date: formData.date,
      weight: Number(formData.weight),
      reps: Number(formData.reps),
    };

    onAddPerformance(newPerformance);

    setFormData({
      date: "",
      weight: "",
      reps: "",
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="date"
        placeholder="Date"
        value={formData.date}
        onChange={(event) =>
          setFormData({
            ...formData,
            date: event.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Poids"
        value={formData.weight}
        onChange={(event) =>
          setFormData({
            ...formData,
            weight: event.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Répétitions"
        value={formData.reps}
        onChange={(event) =>
          setFormData({
            ...formData,
            reps: event.target.value,
          })
        }
      />

      <button type="submit">
        Enregistrer
      </button>
    </form>
    
  );
}

export default PerformanceForm;