import React from 'react';
import { Sun, Moon, Shield } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import './Header.css';

export default function Header() {
  const { role, setRole, theme, toggleTheme } = useFinance();

  return (
    <header className="app-header animate-fade-in">
      <div className="header-left">
        <h1 className="page-title">Dashboard Overview</h1>
        <p className="page-subtitle">Welcome back! Here's your financial summary.</p>
      </div>
      
      <div className="header-actions">
        <div className="role-switcher">
          <Shield size={16} />
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            className="role-select"
          >
            <option value="Viewer">Viewer</option>
            <option value="Admin">Admin</option>
          </select>
        </div>

        <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
}
