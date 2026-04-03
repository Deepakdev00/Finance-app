import React from 'react';

const Insights = ({ transactions, calcTotals, fmt }) => {
  const catTotals = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    catTotals[t.cat] = (catTotals[t.cat] || 0) + t.amount;
  });
  const sorted = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const topCat = sorted[0];
  const totalExp = sorted.reduce((a, [_, v]) => a + v, 0);

  const monthData = {};
  transactions.forEach(t => {
    const m = t.date.slice(0, 7);
    if (!monthData[m]) monthData[m] = { income: 0, expense: 0 };
    if (t.type === 'income') monthData[m].income += t.amount;
    else monthData[m].expense += t.amount;
  });
  const months = Object.keys(monthData).sort();
  const maxExp = Math.max(...months.map(m => monthData[m].expense));

  const monthNames = { '2025-04': 'Apr', '2025-05': 'May', '2025-06': 'Jun' };
  const latest = months[months.length - 1];
  const prev = months[months.length - 2];
  const diff = latest && prev ? monthData[latest].expense - monthData[prev].expense : 0;
  const diffPct = prev ? Math.round(Math.abs(diff) / monthData[prev].expense * 100) : 0;

  const { income, expenses, balance } = calcTotals();
  const savings = income > 0 ? Math.round(balance / income * 100) : 0;

  const CAT_COLORS = {
    'Food & Dining': '#2a5cff',
    'Housing': '#1a8f5a',
    'Transport': '#c47e10',
    'Entertainment': '#9b59b6',
    'Healthcare': '#e74c3c',
    'Shopping': '#e67e22',
    'Utilities': '#16a085',
    'Salary': '#27ae60',
    'Freelance': '#2980b9',
    'Other': '#95a5a6'
  };

  return (
    <div>
      <div className="section-title" style={{ marginBottom: '16px' }}>Financial insights</div>
      <div className="insights-grid">
        <div className="chart-card insights-full">
          <div className="chart-title">Spending by category</div>
          <div className="chart-sub">Top expense categories</div>
          <div className="progress-bar-wrap">
            {sorted.slice(0, 6).map(([cat, amt]) => {
              const pct = Math.round(amt / totalExp * 100);
              const col = CAT_COLORS[cat] || '#888';
              return (
                <div key={cat} className="progress-item">
                  <span className="progress-label">{cat.split(' ')[0]}</span>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: col }}></div>
                  </div>
                  <span className="progress-amt">{fmt(amt)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title">Monthly expenses</div>
          <div className="chart-sub">Month-over-month comparison</div>
          <div className="month-compare">
            {months.map(m => {
              const pct = Math.round(monthData[m].expense / maxExp * 100);
              return (
                <div key={m} className="month-row">
                  <span className="month-name" style={{ fontSize: '12px', color: 'var(--muted)' }}>
                    {monthNames[m] || m}
                  </span>
                  <div className="month-bar" style={{ background: '#2a5cff', width: `${pct}%`, minWidth: '40px' }}>
                    <span className="month-val">{fmt(monthData[m].expense)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title">Key observations</div>
          <div className="chart-sub">Auto-generated insights</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
            <div style={{ padding: '10px 14px', background: 'var(--red-soft)', borderRadius: '8px', borderLeft: '3px solid var(--red)' }}>
              <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--red)', marginBottom: '2px' }}>Top spending category</div>
              <div style={{ fontSize: '13px', color: 'var(--text)' }}>
                {topCat ? topCat[0] : '—'} at {topCat ? fmt(topCat[1]) : '$0'} ({topCat ? Math.round(topCat[1] / totalExp * 100) : 0}% of expenses)
              </div>
            </div>
            <div style={{ padding: '10px 14px', background: diff > 0 ? 'var(--red-soft)' : 'var(--green-soft)', borderRadius: '8px', borderLeft: `3px solid ${diff > 0 ? 'var(--red)' : 'var(--green)'}` }}>
              <div style={{ fontSize: '12px', fontWeight: '500', color: diff > 0 ? 'var(--red)' : 'var(--green)', marginBottom: '2px' }}>Month-over-month</div>
              <div style={{ fontSize: '13px', color: 'var(--text)' }}>
                Expenses {diff > 0 ? 'increased' : 'decreased'} by {diffPct}% vs last month
              </div>
            </div>
            <div style={{ padding: '10px 14px', background: savings >= 20 ? 'var(--green-soft)' : 'var(--amber-soft)', borderRadius: '8px', borderLeft: `3px solid ${savings >= 20 ? 'var(--green)' : 'var(--amber)'}` }}>
              <div style={{ fontSize: '12px', fontWeight: '500', color: savings >= 20 ? 'var(--green)' : 'var(--amber)', marginBottom: '2px' }}>Savings rate</div>
              <div style={{ fontSize: '13px', color: 'var(--text)' }}>
                {savings}% of income saved — {savings >= 20 ? 'great job!' : 'aim for 20%+'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;