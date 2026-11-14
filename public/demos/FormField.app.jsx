import React, { useState } from 'react';
import FormField from "../components/FormField";
import Input from "../components/Input";
export default function App() {
  const [nom, setNom] = useState("");
  return (
    <div className="p-6 max-w-sm space-y-4">
      <FormField label="Nom complet" required error={nom.length > 0 && nom.length < 3 ? "Minimum 3 caractères" : ""}>
        <Input value={nom} onChange={setNom} placeholder="Ex : Marie Dupont" />
      </FormField>
    </div>
  );
}
