"use client";
import { useState } from "react";

const rpeOptions: number[] = [];
for (let i = 4; i <= 10; i += 0.5) {
  rpeOptions.push(i);
}

function LogSetForm() {
  const [liftType, setLiftType] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [rpeValue, setRpeValue] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (liftType === "") {
      setError("Please select a lift.");
      return;
    }
    if (Number(weight) <= 0) {
      setError("Please enter a valid weight.");
      return;
    }
    if (Number(reps) <= 0 || Number.isInteger(Number(reps)) === false) {
      setError("Please enter a valid number of reps.");
      return;
    }
    if (Number(rpeValue) < 4 || Number(rpeValue) > 10) {
      setError("Please enter a valid rpe value.");
      return;
    }
    setError("");

    const loggedSet = {
      lift: liftType,
      weight: Number(weight),
      reps: Number(reps),
      rpe: Number(rpeValue),
    };
    console.log(loggedSet);
    setLiftType("");
    setWeight("");
    setReps("");
    setRpeValue("");
  }
  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="LogSet">Log your set</label>
      <select
        id="LogSet"
        value={liftType}
        onChange={(e) => setLiftType(e.target.value)}
      >
        <option value="">Select lift type</option>
        <option value="bench">Bench Press</option>
        <option value="squat">Squat</option>
        <option value="deadlift">Deadlift</option>
      </select>

      <label htmlFor="Weight">weight</label>
      <input
        type="number"
        id="Weight"
        step="0.5"
        min="1"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <label htmlFor="Reps">Reps</label>
      <input
        type="number"
        id="Reps"
        step="1"
        min="1"
        value={reps}
        onChange={(e) => setReps(e.target.value)}
      />

      <label htmlFor="RPE">RPE</label>
      <select
        id="RPE"
        value={rpeValue}
        onChange={(e) => setRpeValue(e.target.value)}
      >
        <option value="">Select RPE</option>
        {rpeOptions.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>
      {error && <p>{error}</p>}
      <button type="submit">Submit your set</button>
    </form>
  );
}
export default LogSetForm;
