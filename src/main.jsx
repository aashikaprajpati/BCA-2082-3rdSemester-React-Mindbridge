import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MoodProvider } from './context/MoodContext';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MoodProvider>
      <App />
    </MoodProvider>
  </StrictMode>
);
