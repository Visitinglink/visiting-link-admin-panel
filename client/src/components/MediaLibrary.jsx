import React, { useEffect, useState } from 'react';
import { listMedia, deleteMedia, deleteMultipleMedia } from '../api/media';
import { useToast } from '../contexts/ToastContext';

const MediaLibrary = ({ onSelect, defaultTab = 'image', onFolderChange, currentFolder: propCurrentFolder }) => {
  const { success: showSuccess, error: showError } = useToast();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [items, setItems] = useState([]);
  const [folders, setFolders] = useState([]);
  const [currentFolder, setCurrentFolder] = useState(propCurrentFolder || '');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [pinnedFolders, setPinnedFolders] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('pinnedFolders') || '[]'));
    } catch {
      return new Set();
    }
  });

  // Save pinned folders to localStorage
  useEffect(() => {
    localStorage.setItem('pinnedFolders', JSON.stringify(Array.from(pinnedFolders)));
  }, [pinnedFolders]);

  const load = async () => {
    try {
      setLoading(true);
      const res = await listMedia({ type: activeTab, q, folder: currentFolder });
      setItems(res.items || []);
      setFolders(res.folders || []);
      setSelectedItems(new Set()); // Clear selection on load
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
      load();
    } catch (err) {
      showError(err.message || 'Failed to delete media');
    } finally {
      setDeletingId(null);
    }
  };

  const handleMassDelete = async () => {
    if (selectedItems.size === 0) {
      showError('No items selected');
      return;
    }
    
    if (!window.confirm(`Are you sure you want to delete ${selectedItems.size} item(s)?`)) {
      return;
    }

    try {
      const ids = Array.from(selectedItems);
      await deleteMultipleMedia(ids);
      showSuccess(`Deleted ${ids.length} item(s) successfully`);
      setSelectedItems(new Set());
      load();
    } catch (err) {
      showError(err.message || 'Failed to delete media');
    }
  };

  const handleFolderChange = (folder) => {
    setCurrentFolder(folder);
    setSelectedItems(new Set());
    if (onFolderChange) {
      onFolderChange(folder);
    }
  };

  const togglePin = (folder) => {
    const newPinned = new Set(pinnedFolders);
    if (newPinned.has(folder)) {
      newPinned.delete(folder);
    } else {
      newPinned.add(folder);
    }
    setPinnedFolders(newPinned);
  };

  const toggleSelect = (itemId) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(items.map(item => item._id)));
    }
  };

  useEffect(() => { load(); }, [activeTab, currentFolder, q]);

  // Sort folders: pinned first, then alphabetically
  const sortedFolders = [...folders].filter(f => f).sort((a, b) => {
    const aPinned = pinnedFolders.has(a);
    const bPinned = pinnedFolders.has(b);
    if (aPinned && !bPinned) return -1;
    if (!aPinned && bPinned) return 1;
    return a.localeCompare(b);
  });

  return (
    <div className="flex flex-1 overflow-hidden bg-gray-50">
      {/* Left Sidebar - Folders (Mac-like style) */}
      <div className="w-64 bg-gray-50 border-r border-gray-300 flex flex-col shadow-sm">
        {/* Tab Selector */}
        <div className="p-3 border-b border-gray-300 bg-white">
          <div className="flex gap-1">
            <button 
              className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${activeTab==='icon'?'bg-blue-600 text-white shadow-sm':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`} 
              onClick={() => { setActiveTab('icon'); setCurrentFolder(''); handleFolderChange(''); }}
            >
              Icons
            </button>
            <button 
              className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${activeTab==='image'?'bg-blue-600 text-white shadow-sm':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`} 
              onClick={() => { setActiveTab('image'); setCurrentFolder(''); handleFolderChange(''); }}
            >
              Images
            </button>
            <button 
              className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${activeTab==='background'?'bg-blue-600 text-white shadow-sm':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`} 
              onClick={() => { setActiveTab('background'); setCurrentFolder(''); handleFolderChange(''); }}
            >
              Backgrounds
            </button>
          </div>
        </div>

        {/* Folder List */}
        <div className="flex-1 overflow-y-auto p-2">
          <div className="space-y-0.5">

            
            {/* Create Folder Button */}
            <button
              onClick={() => setShowCreateFolder(true)}
              className="w-full text-left px-3 py-2.5 rounded-md flex items-center gap-2.5 text-gray-600 hover:bg-gray-200 mt-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span className="text-sm font-medium">New Folder</span>
            </button>


            {/* All Items */}
            <button
              onClick={() => handleFolderChange('')}
              className={`w-full text-left px-3 py-2.5 rounded-md flex items-center justify-between group transition-colors ${
                currentFolder === '' 
                  ? 'bg-blue-500 text-white shadow-sm' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <svg className={`w-5 h-5 flex-shrink-0 ${currentFolder === '' ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span className="text-sm font-medium">All</span>
              </div>
            </button>

            {/* Pinned Folders */}
            {sortedFolders.filter(f => pinnedFolders.has(f)).length > 0 && (
              <>
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-3 mb-1">
                  Pinned
                </div>
                {sortedFolders.filter(f => pinnedFolders.has(f)).map(folder => (
                  <button
                    key={`pinned-${folder}`}
                    onClick={() => handleFolderChange(folder)}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center justify-between group transition-colors ${
                      currentFolder === folder 
                        ? 'bg-blue-500 text-white shadow-sm' 
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <svg className={`w-5 h-5 flex-shrink-0 ${currentFolder === folder ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                      </svg>
                      <span className="text-sm truncate font-medium">{folder}</span>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); togglePin(folder); }}
                      className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
                        currentFolder === folder 
                          ? 'hover:bg-blue-600' 
                          : 'hover:bg-gray-300'
                      }`}
                      title="Unpin"
                    >
                      <svg className={`w-4 h-4 ${currentFolder === folder ? 'text-white' : 'text-yellow-600'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  </button>
                ))}
              </>
            )}

            {/* Regular Folders */}
            {sortedFolders.filter(f => !pinnedFolders.has(f)).length > 0 && (
              <>
                {sortedFolders.filter(f => !pinnedFolders.has(f)).length > 0 && pinnedFolders.size > 0 && (
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-3 mb-1">
                    Folders
                  </div>
                )}
                {sortedFolders.filter(f => !pinnedFolders.has(f)).map(folder => (
                  <button
                    key={folder}
                    onClick={() => handleFolderChange(folder)}
                    className={`w-full text-left px-3 py-2.5 rounded-md flex items-center justify-between group transition-colors ${
                      currentFolder === folder 
                        ? 'bg-blue-500 text-white shadow-sm' 
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <svg className={`w-5 h-5 flex-shrink-0 ${currentFolder === folder ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                      </svg>
                      <span className="text-sm truncate font-medium">{folder}</span>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); togglePin(folder); }}
                      className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
                        currentFolder === folder 
                          ? 'hover:bg-blue-600' 
                          : 'hover:bg-gray-300'
                      }`}
                      title="Pin folder"
                    >
                      <svg className={`w-4 h-4 ${currentFolder === folder ? 'text-white' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                    </button>
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right Content - Images Grid (Mac-like style) */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-300 bg-gray-50">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex-1">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search images..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              {selectedItems.size > 0 && (
                <>
                  <span className="text-sm text-gray-600 font-medium">{selectedItems.size} selected</span>
                  <button
                    onClick={handleMassDelete}
                    className="px-4 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700 transition-colors shadow-sm"
                  >
                    Delete Selected ({selectedItems.size})
                  </button>
                </>
              )}
              <button
                onClick={load}
                className="px-4 py-2 bg-gray-700 text-white rounded-md text-sm hover:bg-gray-800 transition-colors shadow-sm"
              >
                Refresh
              </button>
            </div>
          </div>
          {items.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                onClick={toggleSelectAll}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                {selectedItems.size === items.length ? 'Deselect All' : 'Select All'}
              </button>
              {selectedItems.size > 0 && (
                <span className="text-xs text-gray-500">•</span>
              )}
              {selectedItems.size > 0 && (
                <span className="text-xs text-gray-600">
                  {selectedItems.size} of {items.length} selected
                </span>
              )}
            </div>
          )}
        </div>

        {/* Images Grid */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {loading ? (
            <div className="text-gray-500 text-center py-12">Loading...</div>
          ) : items.length === 0 ? (
            <div className="text-gray-500 text-center py-12">
              {q ? 'No images found matching your search' : 'No images in this folder'}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-8 gap-4">
              {items.map(item => (
                <div
                  key={item._id}
                  className={`relative border border-gray-300 rounded-lg overflow-hidden bg-white hover:shadow-lg transition-all cursor-pointer ${
                    selectedItems.has(item._id) ? 'ring-2 ring-blue-500 border-blue-500 shadow-md' : 'hover:border-gray-400'
                  }`}
                >
                  {/* Checkbox */}
                  <div className="absolute top-2 left-2 z-10 bg-white rounded shadow-sm">
                    <input
                      type="checkbox"
                      checked={selectedItems.has(item._id)}
                      onChange={() => toggleSelect(item._id)}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </div>

                  {/* Image */}
                  <div
                    className="aspect-square bg-gray-100 cursor-pointer"
                    onClick={() => onSelect && onSelect(item)}
                  >
                    <img
                      src={item.url}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-2 border-t">
                    <div className="text-xs font-medium truncate" title={item.name}>
                      {item.name}
                    </div>
                    <div className="text-[10px] text-gray-500">{item.type}</div>
                    
                    {/* Actions */}
                    <div className="flex gap-1 mt-2">
                      <button
                        onClick={() => onSelect && onSelect(item)}
                        className="flex-1 px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        Select
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(item)}
                        disabled={deletingId === item._id}
                        className={`px-2 py-1 text-xs rounded ${
                          deletingId === item._id
                            ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                            : 'bg-red-600 text-white hover:bg-red-700'
                        }`}
                      >
                        {deletingId === item._id ? '...' : 'Del'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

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
              onKeyDown={(e) => {
                if (e.key === 'Enter' && newFolderName.trim()) {
                  handleFolderChange(newFolderName.trim());
                  setShowCreateFolder(false);
                  setNewFolderName('');
                  load();
                }
              }}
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
