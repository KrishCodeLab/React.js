import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Model from './Model.jsx';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Model></Model>
  </StrictMode>
)
