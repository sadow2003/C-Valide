"use client";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

export default function Projet() {
  const projets = useQuery(api.project.list) || [];
  const addProjet = useMutation(api.project.add);
  const updateProjet = useMutation(api.project.update);
  const removeProjet = useMutation(api.project.remove);

  const [form, setForm] = useState({ 
    titre: "", 
    description: "", 
    github: "", 
  });
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isEditing) {
      // Update existing project
      await updateProjet({ 
        id: editingId,
        titre: form.titre, 
        description: form.description, 
        github: form.github,
      });
    } else {
      // Add new project
      await addProjet({ 
        titre: form.titre, 
        description: form.description, 
        github: form.github,
      });
    }
    
    setForm({ titre: "", description: "", github: ""});
    setEditingId(null);
    setIsEditing(false);
  };

  const handleEdit = (projet) => {
    setForm({
      titre: projet.titre,
      description: projet.description,
      github: projet.github,
    });
    setEditingId(projet._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (confirm("are you sure you want to delete this project?")) {
      await removeProjet({ id });
    }
  };

  const cancelEdit = () => {
    setForm({ titre: "", description: "", github: ""});
    setEditingId(null);
    setIsEditing(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Projets</h1>
      <form onSubmit={handleSubmit} className="space-y-2 mb-6 p-4 border rounded">
        <h2 className="text-lg font-semibold">
          {isEditing ? "Edit Project" : "Add a new project"}
        </h2>
        <input 
          placeholder="Titre" 
          value={form.titre} 
          onChange={e => setForm({...form, titre: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <textarea 
          placeholder="Description" 
          value={form.description} 
          onChange={e => setForm({...form, description: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <input 
          placeholder="Lien GitHub" 
          value={form.github} 
          onChange={e => setForm({...form, github: e.target.value})} 
          className="border p-2 w-full"
        />
        <div className="flex gap-2">
          <button 
            type="submit" 
            className="bg-blue-500 text-white p-2 rounded"
          >
            {isEditing ? "Mettre à jour" : "Ajouter"}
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
      
      <h2 className="text-lg font-semibold mb-4">Liste of projets</h2>
      <ul className="space-y-4">
        {projets.map(p => (
          <li key={p._id} className="border p-4 rounded">
            <div className="flex justify-between items-start">
              <div>
                <strong className="text-lg">{p.titre}</strong>
                <p className="text-gray-700">{p.description}</p>
                {p.github && (
                  <p className="mt-1">
                    <span className="font-medium">GitHub:</span>{" "}
                    <a href={p.github} target="_blank" className="text-blue-500 hover:underline">
                      {p.github}
                    </a>
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleEdit(p)}
                  className="bg-yellow-500 text-white p-2 rounded text-sm"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(p._id)}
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