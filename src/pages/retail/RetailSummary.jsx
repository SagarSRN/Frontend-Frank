import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { RefreshCw, Download, FileText } from 'lucide-react';
import { getProject, getRetailEstimate, getEstimateByCategory, downloadPDF, downloadExcel } from '../../services/retailApi';
import MaterialCategoryFilter from '../../components/retail/MaterialCategoryFilter';
import BOQTable from '../../components/retail/BOQTable';

const RetailSummary = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [estimate, setEstimate] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [projectData, estimateData] = await Promise.all([
        getProject(id),
        getRetailEstimate(id)
      ]);
      
      setProject(projectData);
      setEstimate(estimateData);
      
      if (estimateData) {
        const catData = await getEstimateByCategory(estimateData.id);
        setCategoryData(catData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      await downloadPDF(estimate.id);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to download PDF');
    }
  };

  const handleDownloadExcel = async () => {
    try {
      await downloadExcel(estimate.id);
    } catch (error) {
      console.error('Error downloading Excel:', error);
      alert('Failed to download Excel');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading estimate...</div>
      </div>
    );
  }

  if (!estimate) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Estimate Yet</h2>
          <p className="text-gray-600">
            Please upload a DXF file to generate an estimate for this project.
          </p>
        </div>
      </div>
    );
  }

  const filteredData = selectedCategory === 'ALL' 
    ? categoryData 
    : categoryData.filter(cat => cat.category_type === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
        <p className="text-gray-600">Bill of Quantities & Cost Estimate</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Material Cost</p>
          <p className="text-2xl font-bold text-gray-900">
            ₹{parseFloat(estimate.material_cost).toLocaleString('en-IN')}
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Labor Cost</p>
          <p className="text-2xl font-bold text-gray-900">
            ₹{parseFloat(estimate.labor_cost).toLocaleString('en-IN')}
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">GST (18%)</p>
          <p className="text-2xl font-bold text-gray-900">
            ₹{parseFloat(estimate.gst_amount).toLocaleString('en-IN')}
          </p>
        </div>
        
        <div className="bg-purple-600 rounded-lg shadow p-6">
          <p className="text-sm text-purple-100 mb-1">Total Amount</p>
          <p className="text-2xl font-bold text-white">
            ₹{parseFloat(estimate.total).toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 mb-6">
        <button
          onClick={fetchData}
          className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </button>
        
        <button
          onClick={handleDownloadPDF}
          className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          <FileText className="w-4 h-4 mr-2" />
          Download PDF
        </button>
        
        <button
          onClick={handleDownloadExcel}
          className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Excel
        </button>
      </div>

      {/* Category Filter */}
      <MaterialCategoryFilter
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />

      {/* BOQ Table */}
      <BOQTable data={filteredData} />
    </div>
  );
};

export default RetailSummary;