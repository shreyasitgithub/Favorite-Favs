import { useState, useEffect } from "react";
import EntryForm from "./components/EntryForm";
import EntriesTable from "./components/EntriesTable";
import { getEntries } from "./api/entries";
import type { Entry } from "./types";

const App = () => {
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getEntries();
      setEntries(data);
    })();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Favorite Favs</h1>
      <EntryForm onAdd={setEntries} />
      <EntriesTable entries={entries} />
    </div>
  );
};

export default App;
