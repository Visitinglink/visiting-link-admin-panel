import React, { useEffect, useState } from 'react';
import { listMedia, deleteMedia } from '../api/media';
import { useToast } from '../contexts/ToastContext';

const MediaLibrary = ({ onSelect, defaultTab = 'image' }) => {
  const { success: showSuccess, error: showError } = useToast();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);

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
              <div className="flex space-x-2">
                <button onClick={() => { navigator.clipboard.writeText(item.url); showSuccess('URL copied'); }} className="px-2 py-1 text-xs bg-gray-100 rounded">Copy URL</button>
                <button onClick={() => onSelect && onSelect(item)} className="px-2 py-1 text-xs bg-blue-600 text-white rounded">Select</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MediaLibrary;


