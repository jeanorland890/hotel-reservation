import React, { useState } from 'react';
import Input from "../components/Input";
export default function App() {
  const [a, setA] = useState("");
  const [n, setN] = useState("");
  return (
    <div className="p-6 max-w-sm space-y-4">
      <Input label="Nom" icon="👤" value={a} onChange={setA} placeholder="Votre nom" />
      <Input label="Prix (nombre filtré)" type="number" value={n} onChange={setN} placeholder="0.00" />
      <Input label="Erreur" value="abc" error="Champ invalide" />
      <Input label="Désactivé" value="Lecture seule" disabled />
    </div>
  );
}