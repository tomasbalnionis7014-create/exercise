"use client";
import { useState } from "react";

const rpe = [];
for (let i = 4; i <= 10; i += 0.5) {
  rpe.push(i);
}

function LogSetForm() {
  const [liftType, setLiftType] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [rpeValue, setRpeValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    console.log("liftType", liftType);
    console.log("weight", weight);
    console.log("reps", reps);
    console.log("rpeValue", rpeValue);
  }
  return (
    <form onSubmit={handleSubmit}>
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
        {rpe.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>

      <button type="submit">Submit your set</button>
    </form>
  );
}
export default LogSetForm;
