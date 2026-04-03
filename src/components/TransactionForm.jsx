import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORIES } from '../data/mockData';
import { X, Plus, Save } from 'lucide-react';
import './TransactionForm.css';

export default function TransactionForm({ onClose, initialData = null }) {
  const { addTransaction, updateTransaction } = useFinance();
  
  const getLocalToday = () => {
    const tzoffset = (new Date()).getTimezoneOffset() * 60000;
    return new Date(Date.now() - tzoffset).toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState(
    initialData ? { ...initialData, date: initialData.date.split('T')[0] } : {
      description: '',
      amount: '',
      category: CATEGORIES[0],
      type: 'expense',
      date: getLocalToday()
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (initialData) {
      updateTransaction(initialData.id, {
        ...formData,
        amount: parseFloat(formData.amount)
      });
    } else {
      addTransaction({
        ...formData,
        amount: parseFloat(formData.amount)
      });
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content animate-fade-in">
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
        <h2 className="modal-title">{initialData ? 'Edit Transaction' : 'New Transaction'}</h2>
        
        <form onSubmit={handleSubmit} className="tx-form">
          <div className="form-group">
            <label>Type</label>
            <div className="type-toggle">
              <button 
                type="button"
                className={`toggle-btn ${formData.type === 'expense' ? 'active expense' : ''}`}
                onClick={() => setFormData({...formData, type: 'expense'})}
              >
                Expense
              </button>
              <button 
                type="button" 
                className={`toggle-btn ${formData.type === 'income' ? 'active income' : ''}`}
                onClick={() => setFormData({...formData, type: 'income'})}
              >
                Income
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Amount ($)</label>
            <input 
              type="number" 
              step="0.01"
              required 
              autoFocus
              value={formData.amount}
              onChange={e => setFormData({...formData, amount: e.target.value})}
              placeholder="0.00"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <input 
              type="text" 
              required 
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              placeholder="e.g. Groceries"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select 
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            
            <div className="form-group">
              <label>Date</label>
              <input 
                type="date" 
                required 
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary submit-btn">
            {initialData ? <><Save size={18} /> Save Changes</> : <><Plus size={18} /> Add Transaction</>}
          </button>
        </form>
      </div>
    </div>
  );
}
