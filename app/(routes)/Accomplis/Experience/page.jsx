"use client";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

export default function Experience() {
  const experiences = useQuery(api.experience.list) || [];
  const addExperience = useMutation(api.experience.add);
  const updateExperience = useMutation(api.experience.update);
  const removeExperience = useMutation(api.experience.remove);

  const [form, setForm] = useState({ 
    post: "", 
    entreprise: "", 
    duree: "" 
  });
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isEditing) {
      await updateExperience({ 
        id: editingId,
        post: form.post, 
        entreprise: form.entreprise, 
        duree: form.duree
      });
    } else {
      await addExperience(form);
    }
    
    setForm({ post: "", entreprise: "", duree: "" });
    setEditingId(null);
    setIsEditing(false);
  };

  const handleEdit = (experience) => {
    setForm({
      post: experience.post,
      entreprise: experience.entreprise,
      duree: experience.duree
    });
    setEditingId(experience._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this experience?")) {
      await removeExperience({ id });
    }
  };

  const cancelEdit = () => {
    setForm({ post: "", entreprise: "", duree: "" });
    setEditingId(null);
    setIsEditing(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Experiences</h1>
      <form onSubmit={handleSubmit} className="space-y-2 mb-6 p-4 border rounded">
        <h2 className="text-lg font-semibold">
          {isEditing ? "Edit Experience" : "Add New Experience"}
        </h2>
        <input 
          placeholder="Post" 
          value={form.post} 
          onChange={e => setForm({...form, post: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <input 
          placeholder="Entreprise" 
          value={form.entreprise} 
          onChange={e => setForm({...form, entreprise: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <input 
          placeholder="Time" 
          value={form.duree} 
          onChange={e => setForm({...form, duree: e.target.value})} 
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
      
      <h2 className="text-lg font-semibold mb-4">Liste of experiences</h2>
      <ul className="space-y-4">
        {experiences.map(e => (
          <li key={e._id} className="border p-4 rounded">
            <div className="flex justify-between items-start">
              <div>
                <strong className="text-lg">{e.post}</strong>
                <p className="text-gray-700">{e.entreprise}</p>
                <p className="text-gray-600">Durée: {e.duree}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleEdit(e)}
                  className="bg-yellow-500 text-white p-2 rounded text-sm"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(e._id)}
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
