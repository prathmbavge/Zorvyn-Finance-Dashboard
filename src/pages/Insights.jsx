import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Lightbulb, TrendingDown, ArrowUpRight, AlertCircle } from 'lucide-react';
import './Insights.css';

export default function Insights() {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    const expenses = transactions.filter(t => t.type === 'expense');
    
    // Highest spending category
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    
    let highestCategory = '';
    let highestAmount = 0;
    
    Object.entries(categoryTotals).forEach(([cat, amt]) => {
      if (amt > highestAmount) {
        highestAmount = amt;
        highestCategory = cat;
      }
    });

    // Biggest single expense
    const biggestExpense = [...expenses].sort((a, b) => b.amount - a.amount)[0];

    // Income vs Expense ratio
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
    
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0;

    return {
      highestCategory,
      highestAmount,
      biggestExpense,
      savingsRate,
      totalIncome,
      totalExpense
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="insights-page">
        <div className="empty-state">Add some transactions to generate insights.</div>
      </div>
    );
  }

  return (
    <div className="insights-page animate-fade-in">
      <div className="page-header">
        <h2 className="section-title">AI Financial Insights</h2>
      </div>

      <div className="insights-grid">
        <div className="insight-card highlight">
          <div className="insight-icon"><Lightbulb size={24} /></div>
          <div>
            <h3>Top Spending Area</h3>
            <p>Your highest spending category is <strong>{insights.highestCategory}</strong> at <strong>${insights.highestAmount.toLocaleString()}</strong>.</p>
            <span className="insight-action">Consider setting a budget for {insights.highestCategory}.</span>
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon"><TrendingDown size={24} className="text-danger" /></div>
          <div>
            <h3>Largest Single Expense</h3>
            <p>Your largest recent expense was <strong>{insights.biggestExpense?.description}</strong> (${insights.biggestExpense?.amount.toLocaleString()}).</p>
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon"><ArrowUpRight size={24} className="text-success" /></div>
          <div>
            <h3>Savings Rate</h3>
            <p>You are saving approximately <strong>{insights.savingsRate}%</strong> of your reported income.</p>
            <span className="insight-action">
              {Number(insights.savingsRate) > 20 ? 'Great job! You are above the 20% rule.' : 'Try reducing discretionary spending to boost savings.'}
            </span>
          </div>
        </div>

        <div className="insight-card warning">
          <div className="insight-icon"><AlertCircle size={24} /></div>
          <div>
            <h3>Cashflow Alert</h3>
            <p>
              {insights.totalExpense > insights.totalIncome 
                ? 'Warning: Your expenses currently exceed your income. Review your recent spending.' 
                : 'Your cashflow is positive. You are spending less than you earn.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
