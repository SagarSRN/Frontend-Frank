import api from "../../services/api";
import React from "react";


const GenerateEstimateButton = ({ projectId, refresh }) => {
  const handleGenerate = async () => {
    try {
      await api.post(`estimate/${projectId}/`);
      refresh();
    } catch (err) {
      console.error("Estimate error", err);
    }
  };

  return (
    <button
      className="px-3 py-1 bg-green-600 text-white rounded"
      onClick={handleGenerate}
    >
      Generate Estimate
    </button>
  );
};

export default GenerateEstimateButton;
