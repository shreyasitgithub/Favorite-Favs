import React from "react";
import type { Entry } from "../types";


interface Props {
  entries: Entry[];
}

const EntriesTable: React.FC<Props> = ({ entries }) => {
  return (
    <table className="min-w-full bg-white border rounded shadow">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-3 border">Title</th>
          <th className="p-3 border">Description</th>
          <th className="p-3 border">Created</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry) => (
          <tr key={entry.id}>
            <td className="p-3 border">{entry.title}</td>
            <td className="p-3 border">{entry.description}</td>
            <td className="p-3 border text-sm text-gray-500">
              {new Date(entry.createdAt || "").toLocaleString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EntriesTable;
