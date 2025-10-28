"use client";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

export default function FormationPage() {
  const formations = useQuery(api.formation.list) || [];
  const addFormation = useMutation(api.formation.add);
  const updateFormation = useMutation(api.formation.update);
  const removeFormation = useMutation(api.formation.remove);

  const [form, setForm] = useState({ 
    diplome: "", 
    etablissement: "", 
    annee: "" 
  });
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isEditing) {
      await updateFormation({ 
        id: editingId,
        diplome: form.diplome, 
        etablissement: form.etablissement, 
        annee: form.annee
      });
    } else {
      await addFormation(form);
    }
    
    setForm({ diplome: "", etablissement: "", annee: "" });
    setEditingId(null);
    setIsEditing(false);
  };

  const handleEdit = (formation) => {
    setForm({
      diplome: formation.diplome,
      etablissement: formation.etablissement,
      annee: formation.annee
    });
    setEditingId(formation._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (confirm("are you sure you want to delete this formation?")) {
      await removeFormation({ id });
    }
  };

  const cancelEdit = () => {
    setForm({ diplome: "", etablissement: "", annee: "" });
    setEditingId(null);
    setIsEditing(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Formations</h1>
      <form onSubmit={handleSubmit} className="space-y-2 mb-6 p-4 border rounded">
        <h2 className="text-lg font-semibold">
          {isEditing ? "Modifier la formation" : "Ajouter une nouvelle formation"}
        </h2>
        <input 
          placeholder="Diplôme" 
          value={form.diplome} 
          onChange={e => setForm({...form, diplome: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <input 
          placeholder="company" 
          value={form.etablissement} 
          onChange={e => setForm({...form, etablissement: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <input 
          placeholder="Year" 
          value={form.annee} 
          onChange={e => setForm({...form, annee: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <div className="flex gap-2">
          <button 
            type="submit" 
            className="bg-blue-500 text-white p-2 rounded"
          >
            {isEditing ? "edit" : "Add"}
          </button>
          {isEditing && (
            <button 
              type="button" 
              onClick={cancelEdit}
              className="bg-gray-500 text-white p-2 rounded"
            >
              cancel
            </button>
          )}
        </div>
      </form>

      <h2 className="text-lg font-semibold mb-4">Liste of formations</h2>
      <ul className="space-y-4">
        {formations.map(f => (
          <li key={f._id} className="border p-4 rounded">
            <div className="flex justify-between items-start">
              <div>
                <strong className="text-lg">{f.diplome}</strong>
                <p className="text-gray-700">{f.etablissement}</p>
                <p className="text-gray-600">Année: {f.annee}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleEdit(f)}
                  className="bg-yellow-500 text-white p-2 rounded text-sm"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(f._id)}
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