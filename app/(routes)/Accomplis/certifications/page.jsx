"use client";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

export default function Certification() {
  const certifications = useQuery(api.certification.list) || [];
  const addCertification = useMutation(api.certification.add);
  const updateCertification = useMutation(api.certification.update);
  const removeCertification = useMutation(api.certification.remove);

  const [form, setForm] = useState({ 
    titre: "", 
    organisme: "", 
    date: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isEditing) {
      await updateCertification({ 
        id: editingId,
        titre: form.titre, 
        organisme: form.organisme, 
        date: form.date
      });
    } else {
      await addCertification({ 
        titre: form.titre, 
        organisme: form.organisme, 
        date: form.date,
      });
    }

    setForm({ titre: "", organisme: "", date: "" });
    setEditingId(null);
    setIsEditing(false);
  };

  const handleEdit = (certification) => {
    setForm({
      titre: certification.titre,
      organisme: certification.organisme,
      date: certification.date,
      file: null
    });
    setEditingId(certification._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (confirm("are you sure you want to delete this certification?")) {
      await removeCertification({ id });
    }
  };

  const cancelEdit = () => {
    setForm({ titre: "", organisme: "", date: ""});
    setEditingId(null);
    setIsEditing(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Certifications</h1>
      <form onSubmit={handleSubmit} className="space-y-2 mb-6 p-4 border rounded">
        <h2 className="text-lg font-semibold">
          {isEditing ? "edit certification" : "add certification"}
        </h2>
        <input 
          placeholder="Titre" 
          value={form.titre} 
          onChange={e => setForm({...form, titre: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <input 
          placeholder="Organisme" 
          value={form.organisme} 
          onChange={e => setForm({...form, organisme: e.target.value})} 
          className="border p-2 w-full"
          required
        />
        <input 
          placeholder="Date" 
          value={form.date} 
          onChange={e => setForm({...form, date: e.target.value})} 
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
              Annuler
            </button>
          )}
        </div>
      </form>

      <h2 className="text-lg font-semibold mb-4">Liste of certifications</h2>
      <ul className="space-y-4">
        {certifications.map(c => (
          <li key={c._id} className="border p-4 rounded">
            <div className="flex justify-between items-start">
              <div>
                <strong className="text-lg">{c.titre}</strong>
                <p className="text-gray-700">{c.organisme}</p>
                <p className="text-gray-600">Date: {c.date}</p>
                {c.fileUrl && (
                  <a 
                    href={c.fileUrl} 
                    target="_blank" 
                    className="inline-block mt-2 text-blue-500 hover:underline"
                  >
                    see the certificate
                  </a>
                )}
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