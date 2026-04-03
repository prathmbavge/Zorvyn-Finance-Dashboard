import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import './DashboardOverview.css';

export default function DashboardOverview({ onNavigate }) {
  const { transactions, setGlobalSearch } = useFinance();

  // Calculate summaries
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      if (curr.type === 'income') {
        acc.totalIncome += curr.amount;
        acc.balance += curr.amount;
      } else {
        acc.totalExpense += curr.amount;
        acc.balance -= curr.amount;
      }
      return acc;
    }, { totalIncome: 0, totalExpense: 0, balance: 0 });
  }, [transactions]);

  // Format data for time-based chart
  // Group by date and calculate running balance
  const areaData = useMemo(() => {
    // Sort transactions by date ascending
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    let currentBalance = 0;
    
    // Group by Date for simplicity in this demo, summing net change per day
    const grouped = sorted.reduce((acc, t) => {
      const net = t.type === 'income' ? t.amount : -t.amount;
      if (!acc[t.date]) acc[t.date] = 0;
      acc[t.date] += net;
      return acc;
    }, {});

    const trend = [];
    Object.keys(grouped).sort().forEach(date => {
      currentBalance += grouped[date];
      trend.push({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        Balance: currentBalance,
      });
    });

    return trend;
  }, [transactions]);

  // Format data for category breakdown (Expenses only)
  const pieData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const grouped = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value); // Sort largest to smallest
  }, [transactions]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#64748b'];

  return (
    <div className="dashboard-overview animate-fade-in">
      
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-header">
            <span className="card-title">Total Balance</span>
            <div className="icon-wrapper bg-blue"><Wallet size={20} /></div>
          </div>
          <h2 className="card-value">${balance.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
          <div className="card-trend text-success">
            <TrendingUp size={16} />
            <span>+2.5% vs last month</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-header">
            <span className="card-title">Total Income</span>
            <div className="icon-wrapper bg-green"><TrendingUp size={20} /></div>
          </div>
          <h2 className="card-value">${totalIncome.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
          <div className="card-trend text-success">
            <TrendingUp size={16} />
            <span>+12.0% vs last month</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-header">
            <span className="card-title">Total Expenses</span>
            <div className="icon-wrapper bg-red"><TrendingDown size={20} /></div>
          </div>
          <h2 className="card-value">${totalExpense.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
          <div className="card-trend text-danger">
            <TrendingUp size={16} />
            <span>+4.1% vs last month</span>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card time-chart">
          <h3 className="chart-title">Balance Trend</h3>
          <div className="chart-container">
            {areaData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--brand-primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--brand-primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="date" stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }}
                  />
                  <Area type="monotone" dataKey="Balance" stroke="var(--brand-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-state">No transaction history</div>
            )}
          </div>
        </div>

        <div className="chart-card category-chart">
          <h3 className="chart-title">Spending by Category</h3>
          <div className="chart-container">
             {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      onClick={(data) => {
                        if (data && data.name) {
                          setGlobalSearch(data.name);
                          onNavigate('transactions');
                        }
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => `$${value.toLocaleString()}`}
                      contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: 'var(--text-primary)' }}/>
                  </PieChart>
                </ResponsiveContainer>
             ) : (
               <div className="empty-state">No expense history</div>
             )}
          </div>
        </div>
      </div>

    </div>
  );
}
