import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Upload, FileText, CheckCircle, Loader } from 'lucide-react';
import { getProject, uploadDXF, checkUploadStatus } from '../../services/retailApi';

const RetailUpload = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [project, setProject] = useState(null);
  const [file, setFile] = useState(null);
  const [scale, setScale] = useState('mm');
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      const data = await getProject(id);
      setProject(data);
    } catch (error) {
      console.error('Error fetching project:', error);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (selectedFile) => {
    if (selectedFile && selectedFile.name.toLowerCase().endsWith('.dxf')) {
      setFile(selectedFile);
    } else {
      alert('Please select a valid DXF file');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Please select a file first');
      return;
    }

    setUploading(true);
    setProcessing(true);

    try {
      await uploadDXF(id, file, scale);
      
      // Poll for upload status
      const pollInterval = setInterval(async () => {
        try {
          const status = await checkUploadStatus(id);
          
          if (status.processed) {
            clearInterval(pollInterval);
            setProcessing(false);
            navigate(`/retail/projects/${id}/summary`);
          }
        } catch (error) {
          console.error('Error checking status:', error);
        }
      }, 2000);

      // Timeout after 60 seconds
      setTimeout(() => {
        clearInterval(pollInterval);
        if (processing) {
          setProcessing(false);
          alert('Processing is taking longer than expected. Please check the summary page.');
          navigate(`/retail/projects/${id}/summary`);
        }
      }, 60000);
      
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload file');
      setUploading(false);
      setProcessing(false);
    }
  };

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload DXF File</h1>
        <p className="text-gray-600">Project: {project.name}</p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        {/* Upload Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
            dragActive
              ? 'border-purple-500 bg-purple-50'
              : 'border-gray-300 hover:border-purple-400'
          }`}
        >
          {file ? (
            <div className="space-y-4">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <div>
                <p className="text-lg font-semibold text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button
                onClick={() => setFile(null)}
                className="text-purple-600 hover:text-purple-700 text-sm"
              >
                Choose different file
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <Upload className="w-16 h-16 text-gray-400 mx-auto" />
              <div>
                <p className="text-lg font-semibold text-gray-700 mb-2">
                  Drop DXF file here or click to browse
                </p>
                <input
                  type="file"
                  accept=".dxf"
                  onChange={(e) => handleFileSelect(e.target.files[0])}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg cursor-pointer hover:bg-purple-700 transition-colors"
                >
                  Select File
                </label>
              </div>
              <p className="text-sm text-gray-500">
                Supported format: .dxf (AutoCAD Drawing Exchange Format)
              </p>
            </div>
          )}
        </div>

        {/* Scale Selection */}
        <div className="mt-8">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Drawing Scale
          </label>
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: 'mm', label: 'Millimeters' },
              { value: 'inches', label: 'Inches' },
              { value: 'auto', label: 'Auto-detect' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setScale(option.value)}
                className={`p-4 border-2 rounded-lg text-center transition-all ${
                  scale === option.value
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                <div className="font-semibold">{option.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Upload Button */}
        <div className="mt-8">
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className={`w-full py-4 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2 ${
              !file || uploading
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700'
            }`}
          >
            {processing ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Processing DXF file...
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                Upload and Process
              </>
            )}
          </button>
        </div>

        {processing && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800 text-sm">
              <strong>Processing your file...</strong> This may take a few moments.
              We're analyzing layers, detecting materials, and calculating quantities.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RetailUpload;