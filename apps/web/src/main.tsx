import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { defaultNextwaveClient } from './api/client.js';
import { NextwaveClientProvider } from './api/ClientContext.js';
import { App } from './App.js';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NextwaveClientProvider value={defaultNextwaveClient}>
      <App />
    </NextwaveClientProvider>
  </StrictMode>
);
