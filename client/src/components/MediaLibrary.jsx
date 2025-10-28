import React, { useEffect, useState } from 'react';
import { listMedia, deleteMedia } from '../api/media';
import { useToast } from '../contexts/ToastContext';

const MediaLibrary = ({ onSelect, defaultTab = 'image', onFolderChange }) => {
  const { success: showSuccess, error: showError } = useToast();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [items, setItems] = useState([]);
  const [folders, setFolders] = useState([]);
  const [currentFolder, setCurrentFolder] = useState('');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      const res = await listMedia({ type: activeTab, q, folder: currentFolder });
      setItems(res.items || []);
      setFolders(res.folders || []);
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

  const handleFolderChange = (folder) => {
    setCurrentFolder(folder);
    if (onFolderChange) {
      onFolderChange(folder);
    }
  };

  useEffect(() => { load(); }, [activeTab, currentFolder]);

  return (
    <div className="bg-gray-300 p-4 rounded-xl border border-gray-200 space-y-3">
      <div className="flex items-center space-x-2">
        <button className={`px-3 py-1 rounded ${activeTab==='icon'?'bg-blue-600 text-white':'bg-gray-100'}`} onClick={() => setActiveTab('icon')}>Icons</button>
        <button className={`px-3 py-1 rounded ${activeTab==='image'?'bg-blue-600 text-white':'bg-gray-100'}`} onClick={() => setActiveTab('image')}>Images</button>
        <button className={`px-3 py-1 rounded ${activeTab==='background'?'bg-blue-600 text-white':'bg-gray-100'}`} onClick={() => setActiveTab('background')}>Backgrounds</button>
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search" className="ml-auto px-2 py-1 border rounded" />
        <button onClick={load} className="px-3 py-1 bg-gray-800 text-white rounded">Search</button>
      </div>
      
      {/* Folder Navigation */}
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium">Folders:</span>
        <button 
          onClick={() => handleFolderChange('')} 
          className={`px-2 py-1 text-xs rounded ${currentFolder === '' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
        >
          All
        </button>
        {folders.map(folder => (
          <button 
            key={folder} 
            onClick={() => handleFolderChange(folder)} 
            className={`px-2 py-1 text-xs rounded ${currentFolder === folder ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
          >
            {folder.split('/').pop()}
          </button>
        ))}
        <button 
          onClick={() => setShowCreateFolder(true)} 
          className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
        >
          + New Folder
        </button>
      </div>
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {/* Folder tiles (global) */}
          {!currentFolder && folders.filter(f => f).map(folder => (
            <button 
              key={`folder-${folder}`}
              onClick={() => handleFolderChange(folder)}
              className="border rounded-lg p-4 flex flex-col items-center justify-center space-y-2 bg-white hover:shadow"
            >
              <div className="h-10 w-12 bg-yellow-300 rounded-t-md" />
              <div className="text-xs font-medium truncate w-full text-center" title={folder}>{folder}</div>
            </button>
          ))}

          {/* Media tiles */}
          {items.map(item => (
            <div key={item._id} className="border rounded-lg p-2 flex flex-col items-center space-y-2 bg-white">
              <img src={item.url} alt={item.name} className="w-full h-24 object-contain" />
              <div className="text-[10px] text-gray-500">{item.type}</div>
              <div className="text-xs truncate w-full" title={item.name}>{item.name}</div>
              {item.folder && (
                <div className="text-[10px] text-gray-400 truncate w-full">{item.folder}</div>
              )}
              <div className="flex space-x-1">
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
      
      {/* Create Folder Modal */}
      {showCreateFolder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowCreateFolder(false)} />
          <div className="bg-white rounded-lg p-6 max-w-md mx-4 relative">
            <h3 className="text-lg font-semibold mb-4">Create New Folder</h3>
            <p className="text-gray-600 mb-4">
              Enter a name for the new folder. Images uploaded to this folder will be organized separately.
            </p>
            <input 
              type="text" 
              value={newFolderName} 
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Folder name (e.g., Products, Team Photos)"
              className="w-full px-3 py-2 border rounded mb-4"
            />
            <div className="flex space-x-3 justify-end">
              <button 
                onClick={() => {
                  setShowCreateFolder(false);
                  setNewFolderName('');
                }} 
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (newFolderName.trim()) {
                    handleFolderChange(newFolderName.trim());
                    setShowCreateFolder(false);
                    setNewFolderName('');
                    load();
                  }
                }} 
                disabled={!newFolderName.trim()}
                className={`px-4 py-2 rounded ${
                  !newFolderName.trim() 
                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                Create Folder
              </button>
            </div>
          </div>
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


