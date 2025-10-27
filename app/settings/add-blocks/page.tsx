"use client";
import React, { useState } from "react";
import Link from "next/link";

const AddBlocksPage = () => {
  const [blocks, setBlocks] = useState([
    { id: 1, name: "PPL-269", status: "Active" },
    { id: 2, name: "PPL-270", status: "Inactive" },
  ]);

  const [newBlock, setNewBlock] = useState({ name: "", status: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBlocks([...blocks, { id: blocks.length + 1, ...newBlock }]);
    setNewBlock({ name: "", status: "" });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add New Block</h1>
      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          value={newBlock.name}
          onChange={(e) => setNewBlock({ ...newBlock, name: e.target.value })}
          placeholder="Block Name"
          className="border p-2 mr-2"
        />
        <select
          value={newBlock.status}
          onChange={(e) => setNewBlock({ ...newBlock, status: e.target.value })}
          className="border p-2"
        >
          <option value="">Select Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button type="submit" className="ml-2 bg-green-600 text-white p-2 rounded">
          Add Block
        </button>
      </form>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {blocks.map((block) => (
            <tr key={block.id} className="border">
              <td className="border p-2">{block.id}</td>
              <td className="border p-2">
                <Link 
                  href={`/blocks/${block.name}`}
                  className="text-blue-600 underline"
                >
                  {block.name}
                </Link>
              </td>
              <td className="border p-2">{block.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AddBlocksPage;