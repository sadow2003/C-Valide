
"use client";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

export default function Competence() {
  const competences = useQuery(api.competence.list) || [];
  const addCompetence = useMutation(api.competence.add);
  const updateCompetence = useMutation(api.competence.update);
  const removeCompetence = useMutation(api.competence.remove);

  const [form, setForm] = useState({ 
    nom: "", 
    niveau: "" 
  });
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isEditing) {
      await updateCompetence({ 
        id: editingId,
        nom: form.nom, 
        niveau: form.niveau
      });
    } else {
      await addCompetence(form);
    }
    
    setForm({ nom: "", niveau: "" });
    setEditingId(null);
    setIsEditing(false);
  };

  const handleEdit = (competence) => {
    setForm({
      nom: competence.nom,
      niveau: competence.niveau
    });
    setEditingId(competence._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      await removeCompetence({ id });
    }
  };

  const cancelEdit = () => {
    setForm({ nom: "", niveau: "" });
    setEditingId(null);
    setIsEditing(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Compétences</h1>
      <form onSubmit={handleSubmit} className="space-y-2 mb-6 p-4 border rounded">
        <h2 className="text-lg font-semibold">
          {isEditing ? "Edit Skill" : "Add New Skill"}
        </h2>
        <input 
          placeholder="Name" 
          value={form.nom} 
          onChange={e => setForm({...form, nom: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <input 
          placeholder="Level" 
          value={form.niveau} 
          onChange={e => setForm({...form, niveau: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <div className="flex gap-2">
          <button 
            type="submit" 
            className="bg-blue-500 text-white p-2 rounded"
          >
            {isEditing ? "Update" : "Add"}
          </button>
          {isEditing && (
            <button 
              type="button" 
              onClick={cancelEdit}
              className="bg-gray-500 text-white p-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      
      <h2 className="text-lg font-semibold mb-4">Liste of competences</h2>
      <ul className="space-y-4">
        {competences.map(c => (
          <li key={c._id} className="border p-4 rounded">
            <div className="flex justify-between items-start">
              <div>
                <strong className="text-lg">{c.nom}</strong>
                <p className="text-gray-700">Level: {c.niveau}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleEdit(c)}
                  className="bg-yellow-500 text-white p-2 rounded text-sm"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(c._id)}
                  className="bg-red-500 text-white p-2 rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}