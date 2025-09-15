import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminApp from './AdminApp.jsx';
import PublicCardViewer from './components/PublicCardViewer.jsx';
import { ToastProvider } from './contexts/ToastContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AdminApp />} />
          <Route path="/cards/:cardId" element={<PublicCardViewer />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  </StrictMode>
);
