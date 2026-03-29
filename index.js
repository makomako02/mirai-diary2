import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// ストレージのモック（window.storageがない環境用）
if (!window.storage) {
  const store = {};
  window.storage = {
    get: async (key) => {
      const val = localStorage.getItem(key);
      if (val === null) throw new Error('not found');
      return { key, value: val };
    },
    set: async (key, value) => {
      localStorage.setItem(key, value);
      return { key, value };
    },
    delete: async (key) => {
      localStorage.removeItem(key);
      return { key, deleted: true };
    },
    list: async (prefix) => {
      const keys = Object.keys(localStorage).filter(k => !prefix || k.startsWith(prefix));
      return { keys };
    },
  };
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
