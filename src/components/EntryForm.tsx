// src/components/EntryForm.tsx
import { useState } from "react";
import type { Entry } from "../types";

type Props = {
  onAdd: React.Dispatch<React.SetStateAction<Entry[]>>; // ✅ Fix this line
};

const EntryForm = ({ onAdd }: Props) => {
  const [formData, setFormData] = useState({
    title: "",
    type: "MOVIE",
    director: "",
    budget: "",
    location: "",
    duration: "",
    yearOrTime: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newEntry: Entry = { ...formData, id: Date.now() };
    onAdd((prev) => [...prev, newEntry]); // ✅ Correctly updates state
    setFormData({
      title: "",
      type: "MOVIE",
      director: "",
      budget: "",
      location: "",
      duration: "",
      yearOrTime: "",
      description: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 rounded shadow">
      <input
        type="text"
        placeholder="Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        className="border p-2 w-full"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Add Entry
      </button>
    </form>
  );
};

export default EntryForm;
