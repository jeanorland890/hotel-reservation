import React, { useState } from 'react';
import Input from "./Input";
import {Mail} from "lucide-react";

const valid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export default function EmailInput({ value, onChange, label = "Email", placeholder = "nom@exemple.com" }) {
  const [touched, setTouched] = useState(false);
  const error = touched && value && !valid(value) ? "Adresse email invalide" : "";
  return (
    <Input
      label={label}
      icon={<Mail className='w-4 h-4' />}
      value={value}
      onChange={onChange}
      onBlur={() => setTouched(true)}
      placeholder={placeholder}
      error={error}
    />
  );
}
