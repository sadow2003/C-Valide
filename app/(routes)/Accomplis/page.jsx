"use client";
import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function ProfilePage() {
  const userDetail = useQuery(api.userDetails.getUserDetails); 
  const saveUser = useMutation(api.userDetails.saveUserDetails);

  const [form, setForm] = useState({
    name: "",
    title: "",
    linkedin: "",
    dob: "",
    phone: "",
    email: "",
    address: "",
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveUser(form);
    setEditing(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {!userDetail || editing ? (
        <form onSubmit={handleSubmit} className="space-y-3 bg-gray-100 p-4 rounded">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn URL"
            value={form.linkedin}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </form>
      ) : (
        <div className="bg-white shadow p-4 rounded space-y-2">
          <h2 className="text-xl font-bold">{userDetail.name}</h2>
          <p className="text-gray-600">{userDetail.title}</p>
          <p>
            <a href={userDetail.linkedin} target="_blank" className="text-blue-500 underline">
              LinkedIn
            </a>
          </p>
          <p><strong>DOB:</strong> {userDetail.dob}</p>
          <p><strong>Phone:</strong> {userDetail.phone}</p>
          <p><strong>Email:</strong> {userDetail.email}</p>
          <p><strong>Address:</strong> {userDetail.address}</p>

          <button
            onClick={() => {
              setForm(userDetail);
              setEditing(true);
            }}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
}
