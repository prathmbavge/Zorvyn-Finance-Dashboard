import React, { useState, useMemo, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Search, Filter, Plus, Edit2, Trash2 } from 'lucide-react';
import TransactionForm from '../components/TransactionForm';
import './TransactionsPage.css';

export default function TransactionsPage() {
  const { transactions, role, deleteTransaction, bulkDeleteTransactions, globalSearch, setGlobalSearch } = useFinance();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [searchTerm, setSearchTerm] = useState(globalSearch || '');
  const [selectedIds, setSelectedIds] = useState([]);
  const [filterType, setFilterType] = useState('ALL'); // ALL, income, expense

  useEffect(() => {
    setSearchTerm(globalSearch || '');
  }, [globalSearch]);
  const [sortOrder, setSortOrder] = useState('DATE_DESC');

  // Filter and Sort Logic
  const processedTransactions = useMemo(() => {
    let result = [...transactions];

    // Filter by type
    if (filterType !== 'ALL') {
      result = result.filter(t => t.type === filterType.toLowerCase());
    }

    // Filter by search
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(t => 
        t.description.toLowerCase().includes(lowerSearch) || 
        t.category.toLowerCase().includes(lowerSearch)
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortOrder === 'DATE_DESC') return new Date(b.date) - new Date(a.date);
      if (sortOrder === 'DATE_ASC') return new Date(a.date) - new Date(b.date);
      if (sortOrder === 'AMOUNT_DESC') return b.amount - a.amount;
      if (sortOrder === 'AMOUNT_ASC') return a.amount - b.amount;
      return 0;
    });

    return result;
  }, [transactions, searchTerm, filterType, sortOrder]);

  return (
    <div className="transactions-page animate-fade-in">
      <div className="page-header">
        <h2 className="section-title">Transactions Hub</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {role === 'Admin' && selectedIds.length > 0 && (
            <button className="btn btn-primary" style={{ backgroundColor: 'var(--danger-color)' }} onClick={() => { bulkDeleteTransactions(selectedIds); setSelectedIds([]); }}>
              <Trash2 size={16} /> Delete Selected ({selectedIds.length})
            </button>
          )}
          {role === 'Admin' && (
            <button className="btn btn-primary" onClick={() => { setEditingTx(null); setIsFormOpen(true); }}>
              <Plus size={16} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {isFormOpen && <TransactionForm onClose={() => { setIsFormOpen(false); setEditingTx(null); }} initialData={editingTx} />}

      <div className="controls-bar">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setGlobalSearch(e.target.value);
            }}
          />
        </div>

        <div className="filters">
          <div className="filter-group">
            <Filter size={16} />
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="ALL">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          
          <div className="filter-group hide-mobile">
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="DATE_DESC">Newest First</option>
              <option value="DATE_ASC">Oldest First</option>
              <option value="AMOUNT_DESC">Highest Amount</option>
              <option value="AMOUNT_ASC">Lowest Amount</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-container">
        <table className="transactions-table">
          <thead>
            <tr>
              {role === 'Admin' && (
                <th style={{ width: '40px' }}>
                  <input 
                    type="checkbox" 
                    onChange={(e) => setSelectedIds(e.target.checked ? processedTransactions.map(t => t.id) : [])}
                    checked={processedTransactions.length > 0 && selectedIds.length === processedTransactions.length}
                    style={{ cursor: 'pointer' }}
                  />
                </th>
              )}
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th className="text-right">Amount</th>
              {role === 'Admin' && <th className="text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {processedTransactions.length > 0 ? (
              processedTransactions.map((tx) => (
                <tr key={tx.id}>
                  {role === 'Admin' && (
                    <td>
                      <input 
                        type="checkbox" 
                        checked={selectedIds.includes(tx.id)}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedIds([...selectedIds, tx.id]);
                          else setSelectedIds(selectedIds.filter(id => id !== tx.id));
                        }}
                        style={{ cursor: 'pointer' }}
                      />
                    </td>
                  )}
                  <td>{new Date(tx.date).toLocaleDateString()}</td>
                  <td className="font-medium">{tx.description}</td>
                  <td>
                    <span className="category-badge">{tx.category}</span>
                  </td>
                  <td className={`text-right font-semibold ${tx.type === 'income' ? 'text-success' : ''}`}>
                    {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}
                  </td>
                  {role === 'Admin' && (
                    <td className="actions-cell">
                      <button className="action-btn edit" onClick={() => { setEditingTx(tx); setIsFormOpen(true); }} aria-label="Edit"><Edit2 size={16} /></button>
                      <button className="action-btn delete" onClick={() => deleteTransaction(tx.id)} aria-label="Delete"><Trash2 size={16} /></button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === 'Admin' ? 6 : 4} className="empty-table">
                  <div style={{ padding: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '3rem', opacity: 0.2 }}>📄</div>
                    <p>No transactions found.</p>
                    {role === 'Admin' && (
                      <button className="btn btn-primary" onClick={() => { setEditingTx(null); setIsFormOpen(true); }}>
                        <Plus size={16} /> Add Your First Transaction
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
