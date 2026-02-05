import React, { useState } from "react";
import api from "../../services/api";

const CreateProjectModal = ({ isOpen, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    project_type: "Residential",
    scope: "Civil + Interior",
    location: "",
    builtup_area: "",
  });

  const handleSubmit = async () => {
    try {
      await api.post("projects/", form);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Project create error", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[400px] space-y-4">
        <h2 className="text-lg font-bold">Create Project</h2>

        <input
          className="input"
          placeholder="Project Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="input"
          placeholder="Location"
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <input
          className="input"
          placeholder="Builtup Area (sqft)"
          type="number"
          onChange={(e) =>
            setForm({ ...form, builtup_area: e.target.value })
          }
        />

        <button className="btn-primary w-full" onClick={handleSubmit}>
          Create
        </button>
      </div>
    </div>
  );
};

export default CreateProjectModal;
