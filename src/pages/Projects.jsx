import React, { useEffect, useState } from "react";
import api from "../services/api";
import CreateProjectModal from "../components/common/CreateProjectModal";
import GenerateEstimateButton from "../components/common/GenerateEstimateButton";


const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchProjects = async () => {
    try {
      const res = await api.get("projects/");
      setProjects(res.data);
    } catch (error) {
      console.error("Error fetching projects", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Projects</h1>
        <button
          className="btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          + Create Project
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr className="border-b">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Type</th>
              <th className="p-3 text-left">Scope</th>
              <th className="p-3 text-left">Cost</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-b">
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.project_type}</td>
                <td className="p-3">{p.scope}</td>
                <td className="p-3">
                  {p.total_cost ? `₹ ${p.total_cost}` : "—"}
                </td>
                <td className="p-3">
                  <GenerateEstimateButton
                    projectId={p.id}
                    refresh={fetchProjects}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchProjects}
      />
    </div>
  );
};

export default Projects;
