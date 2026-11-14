import React, { useState } from 'react';
import SearchInput from "../components/SearchInput";
export default function App() {
  const [q, setQ] = useState("");
  return (
    <div className="p-6 max-w-sm">
      <SearchInput onSearch={setQ} />
    </div>
  );
}
