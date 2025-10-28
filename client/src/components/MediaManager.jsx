import React, { useState } from 'react';
import MediaUpload from './MediaUpload';
import MediaLibrary from './MediaLibrary';

const MediaManager = ({ isOpen, onClose, onSelect, defaultTab = 'image' }) => {
  const [lastUploaded, setLastUploaded] = useState(null);
  const [currentFolder, setCurrentFolder] = useState('');
  
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute inset-0 p-6 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Media Manager</h2>
            <button onClick={onClose} className="px-3 py-1 bg-gray-100 rounded">Close</button>
          </div>
          <MediaUpload onUploaded={(m) => setLastUploaded(m)} defaultType={defaultTab} currentFolder={currentFolder} />
          <MediaLibrary 
            onSelect={(m) => { onSelect && onSelect(m); onClose && onClose(); }} 
            key={(lastUploaded?._id || 'lib') + defaultTab + (lastUploaded?.url || '')} 
            defaultTab={defaultTab}
            onFolderChange={setCurrentFolder}
          />
        </div>
      </div>
    </div>
  );
};

export default MediaManager;


