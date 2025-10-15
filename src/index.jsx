import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx';
import searchImages from './api.jsx';

//searchImages();

const el = document.getElementById('root');
const root = ReactDOM.createRoot(el);

root.render(<App />)