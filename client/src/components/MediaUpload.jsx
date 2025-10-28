import React, { useState } from 'react';
import { uploadMedia } from '../api/media';
import { useToast } from '../contexts/ToastContext';

const MediaUpload = ({ onUploaded, defaultType = 'image', currentFolder = '' }) => {
  const { success: showSuccess, error: showError } = useToast();
  const [type, setType] = useState(defaultType);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadFolder, setUploadFolder] = useState(currentFolder);

  React.useEffect(() => {
    setType(defaultType);
    setUploadFolder(currentFolder);
  }, [defaultType, currentFolder]);

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
    setPreview(f ? URL.createObjectURL(f) : null);
  };

  const handleUpload = async () => {
    try {
      if (!file) return showError('Select a file');
      setLoading(true);
      const res = await uploadMedia({ file, type, customFolder: uploadFolder });
      if (res.duplicate) {
        showSuccess('Duplicate detected. Using existing media.');
        onUploaded && onUploaded(res.media);
      } else if (res.success) {
        showSuccess('Uploaded');
        onUploaded && onUploaded(res.media);
      } else {
        showError('Upload failed');
      }
      setFile(null);
      setPreview(null);
    } catch (err) {
      showError(err.message || 'Upload error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 space-y-3">
      <div className="flex items-center space-x-3">
        <select value={type} onChange={(e) => setType(e.target.value)} className="px-2 py-1 border rounded">
          <option value="icon">Icon</option>
          <option value="image">Image</option>
          <option value="background">Background</option>
        </select>
        <input 
          type="text" 
          value={uploadFolder} 
          onChange={(e) => setUploadFolder(e.target.value)}
          placeholder="Folder name (optional)"
          className="px-2 py-1 border rounded"
        />
        <input type="file" accept="image/*" onChange={handleFileChange} />
        <button onClick={handleUpload} disabled={loading || !file} className="px-3 py-1 bg-blue-600 text-white rounded disabled:opacity-50">
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </div>
      {preview && (
        <div className="flex justify-center">
          <img src={preview} alt="preview" className="h-24 w-24 object-contain rounded" />
        </div>
      )}
    </div>
  );
};

export default MediaUpload;


