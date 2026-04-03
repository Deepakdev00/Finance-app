import React, { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

const Overview = ({ transactions, calcTotals, fmt, fmtFull }) => {
  const trendChartRef = useRef(null);
  const donutChartRef = useRef(null);

  const { income, expenses, balance } = calcTotals();
  const savingsRate = income > 0 ? Math.round((balance / income) * 100) : 0;

  useEffect(() => {
    renderCharts();
  }, [transactions]);

  const renderCharts = () => {
    const sorted = [...transactions].sort((a, b) => a.date.localeCompare(b.date));
    let running = 0;
    const trendLabels = [];
    const trendData = [];
    sorted.forEach(t => {
      running += (t.type === 'income' ? 1 : -1) * t.amount;
      trendLabels.push(t.date.slice(5));
      trendData.push(running);
    });

    const trendChartData = {
      labels: trendLabels,
      datasets: [{
        label: 'Balance',
        data: trendData,
        borderColor: '#2a5cff',
        backgroundColor: 'rgba(42,92,255,0.08)',
        borderWidth: 2,
        pointRadius: 2,
        fill: true,
        tension: 0.35
      }]
    };

    const trendChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { maxRotation: 45, autoSkip: true, maxTicksLimit: 8, font: { size: 10 } }, grid: { display: false } },
        y: { ticks: { callback: v => '$' + (v / 1000).toFixed(1) + 'k', font: { size: 10 } }, grid: { color: 'rgba(0,0,0,0.05)' } }
      }
    };

    if (trendChartRef.current) {
      trendChartRef.current.data = trendChartData;
      trendChartRef.current.options = trendChartOptions;
      trendChartRef.current.update();
    }

    const catTotals = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      catTotals[t.cat] = (catTotals[t.cat] || 0) + t.amount;
    });
    const cats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
    const labels = cats.map(c => c[0]);
    const vals = cats.map(c => c[1]);
    const colors = labels.map(l => {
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
      return CAT_COLORS[l] || '#888';
    });

    const donutChartData = {
      labels,
      datasets: [{ data: vals, backgroundColor: colors, borderWidth: 0, hoverOffset: 4 }]
    };

    const donutChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ' ' + fmt(ctx.raw) } }
      }
    };

    if (donutChartRef.current) {
      donutChartRef.current.data = donutChartData;
      donutChartRef.current.options = donutChartOptions;
      donutChartRef.current.update();
    }
  };

  const catTotals = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    catTotals[t.cat] = (catTotals[t.cat] || 0) + t.amount;
  });
  const cats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const total = cats.reduce((a, [_, v]) => a + v, 0);

  const legendItems = cats.slice(0, 5).map(([cat, amt]) => {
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
      <span key={cat} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--muted)' }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: CAT_COLORS[cat], display: 'inline-block' }}></span>
        {cat.split(' ')[0]} {Math.round(amt / total * 100)}%
      </span>
    );
  });

  return (
    <div>
      <div className="cards-row">
        <div className="card" style={{ borderTop: '3px solid var(--accent)' }}>
          <div className="card-icon" style={{ background: 'var(--accent-soft)' }}>💳</div>
          <div className="card-label">Total Balance</div>
          <div className="card-value" style={{ color: 'var(--accent)' }}>{fmtFull(balance)}</div>
          <div className="card-delta">
            <span className={balance >= 0 ? 'up' : 'down'}>
              {balance >= 0 ? '▲' : '▼'} {savingsRate}% savings rate
            </span>
          </div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--green)' }}>
          <div className="card-icon" style={{ background: 'var(--green-soft)' }}>↑</div>
          <div className="card-label">Total Income</div>
          <div className="card-value" style={{ color: 'var(--green)' }}>{fmt(income)}</div>
          <div className="card-delta">
            <span className="up">▲ from {transactions.filter(t => t.type === 'income').length} transactions</span>
          </div>
        </div>
        <div className="card" style={{ borderTop: '3px solid var(--red)' }}>
          <div className="card-icon" style={{ background: 'var(--red-soft)' }}>↓</div>
          <div className="card-label">Total Expenses</div>
          <div className="card-value" style={{ color: 'var(--red)' }}>{fmt(expenses)}</div>
          <div className="card-delta">
            <span className="down">▼ {transactions.filter(t => t.type === 'expense').length} expense entries</span>
          </div>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-title">Balance trend</div>
          <div className="chart-sub">Running balance over time</div>
          <div style={{ position: 'relative', height: '220px' }}>
            <Line ref={trendChartRef} data={{ labels: [], datasets: [] }} options={{}} />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-title">Spending breakdown</div>
          <div className="chart-sub">By category</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 12px', marginBottom: '8px' }}>
            {legendItems}
          </div>
          <div style={{ position: 'relative', height: '170px' }}>
            <Doughnut ref={donutChartRef} data={{ labels: [], datasets: [] }} options={{}} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;