const rpe = [];
for (let i = 4; i <= 10; i += 0.5) {
  rpe.push(i);
}

function LogSetForm() {
  return (
    <form>
      <label htmlFor="LogSet">Log your set</label>
      <select id="LogSet">
        <option value="">Select lift type</option>
        <option value="bench">Bench Press</option>
        <option value="squat">Squat</option>
        <option value="deadlift">Deadlift</option>
      </select>

      <label htmlFor="Weight">weight</label>
      <input type="number" id="Weight" step="0.5" min="1" />

      <label htmlFor="Reps">Reps</label>
      <input type="number" id="Reps" step="1" min="1" />

      <label htmlFor="RPE">RPE</label>
      <select id="RPE">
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
