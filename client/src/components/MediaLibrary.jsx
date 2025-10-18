import React, { useEffect, useState } from 'react';
import { listMedia, deleteMedia } from '../api/media';
import { useToast } from '../contexts/ToastContext';

const MediaLibrary = ({ onSelect, defaultTab = 'image' }) => {
  const { success: showSuccess, error: showError } = useToast();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const res = await listMedia({ type: activeTab, q });
      setItems(res.items || []);
    } catch (err) {
      showError(err.message || 'Load error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (item) => {
    try {
      setDeletingId(item._id);
      await deleteMedia(item._id);
      showSuccess('Media deleted successfully');
      setDeleteConfirm(null);
      load(); // Refresh the list
    } catch (err) {
      showError(err.message || 'Failed to delete media');
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => { load(); }, [activeTab]);

  return (
    <div className="bg-gray-300 p-4 rounded-xl border border-gray-200 space-y-3">
      <div className="flex items-center space-x-2">
        <button className={`px-3 py-1 rounded ${activeTab==='icon'?'bg-blue-600 text-white':'bg-gray-100'}`} onClick={() => setActiveTab('icon')}>Icons</button>
        <button className={`px-3 py-1 rounded ${activeTab==='image'?'bg-blue-600 text-white':'bg-gray-100'}`} onClick={() => setActiveTab('image')}>Images</button>
        <button className={`px-3 py-1 rounded ${activeTab==='background'?'bg-blue-600 text-white':'bg-gray-100'}`} onClick={() => setActiveTab('background')}>Backgrounds</button>
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search" className="ml-auto px-2 py-1 border rounded" />
        <button onClick={load} className="px-3 py-1 bg-gray-800 text-white rounded">Search</button>
      </div>
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {items.map(item => (
            <div key={item._id} className="border rounded-lg p-2 flex flex-col items-center space-y-2">
              <img src={item.url} alt={item.name} className="w-full h-24 object-contain" />
              <div className="text-xs truncate w-full" title={item.name}>{item.name}</div>
                <div className="flex space-x-1">
                  {/* <button onClick={() => { navigator.clipboard.writeText(item.url); showSuccess('URL copied'); }} className="px-2 py-1 text-xs bg-gray-100 rounded">Copy</button> */}
                  <button onClick={() => onSelect && onSelect(item)} className="px-2 py-1 text-xs bg-blue-600 text-white rounded">Select</button>
                  <button 
                    onClick={() => setDeleteConfirm(item)} 
                    disabled={deletingId === item._id}
                    className={`px-2 py-1 text-xs rounded ${
                      deletingId === item._id 
                        ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    {deletingId === item._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeleteConfirm(null)} />
          <div className="bg-white rounded-lg p-6 max-w-md mx-4 relative">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="text-gray-600 mb-4">
              Are you sure you want to delete "{deleteConfirm.name}"? This action cannot be undone.
            </p>
            <div className="flex space-x-3 justify-end">
              <button 
                onClick={() => setDeleteConfirm(null)} 
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleDelete(deleteConfirm)} 
                disabled={deletingId === deleteConfirm._id}
                className={`px-4 py-2 rounded ${
                  deletingId === deleteConfirm._id 
                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                {deletingId === deleteConfirm._id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaLibrary;


