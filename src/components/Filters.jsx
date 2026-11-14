import Select from "./Select";
import Button from "./Button";

// filters: [{ key, label, options: [{value,label}] }] ; values: { [key]: value }
export default function Filters({ filters = [], values = {}, onChange, onReset }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      {filters.map((f) => (
        <Select
          key={f.key}
          label={f.label}
          options={f.options}
          value={values[f.key]}
          placeholder="Tous"
          className="w-44"
          onChange={(v) => onChange?.({ ...values, [f.key]: v })}
        />
      ))}
      <Button variant="ghost" onClick={onReset}>Réinitialiser</Button>
    </div>
  );
}
