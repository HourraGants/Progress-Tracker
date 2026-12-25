import { useState } from "react";

function PerformanceForm({ onAddPerformance, onUpdatePerformance, initialPerformance = null, isEditing = false, onCancel }) {

  const [formData, setFormData] = useState({
  date: initialPerformance?.date ?? "",
  weight: initialPerformance?.weight ?? "",
  reps: initialPerformance?.reps ?? "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    const performanceData = {
      date: formData.date,
      weight: Number(formData.weight),
      reps: Number(formData.reps),
    };

    if (
      !performanceData.date ||
      formData.weight === "" ||
      !Number.isFinite(performanceData.weight) ||
      performanceData.weight < 0 ||
      !Number.isInteger(performanceData.reps) ||
      performanceData.reps < 1
    ) {
      return;
    }

    if (isEditing) {
      onUpdatePerformance(performanceData);
    } else {
      const newPerformance = {
        id: crypto.randomUUID(),
        ...performanceData,
      };

      onAddPerformance(newPerformance);

      setFormData({
        date: "",
        weight: "",
        reps: "",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="date"
        placeholder="Date"
        value={formData.date}
        required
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
        required
        min="0" step="any"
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
        required
        min="1"
        step="1"
        onChange={(event) =>
          setFormData({
            ...formData,
            reps: event.target.value,
          })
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

export default PerformanceForm;