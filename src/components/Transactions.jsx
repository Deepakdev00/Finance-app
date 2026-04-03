import React, { useMemo } from 'react';

const Transactions = ({
  transactions,
  role,
  searchQuery,
  setSearchQuery,
  typeFilter,
  setTypeFilter,
  catFilter,
  setCatFilter,
  sortKey,
  sortDir,
  toggleSort,
  openModal,
  deleteTransaction,
  fmt
}) => {
  const categories = useMemo(() => [...new Set(transactions.map(t => t.cat))].sort(), [transactions]);

  const filteredSortedTransactions = useMemo(() => {
    let list = transactions.filter(t => {
      if (typeFilter && t.type !== typeFilter) return false;
      if (catFilter && t.cat !== catFilter) return false;
      if (searchQuery && !t.desc.toLowerCase().includes(searchQuery.toLowerCase()) && !t.cat.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
    list.sort((a, b) => {
      if (sortKey === 'date') return a.date.localeCompare(b.date) * sortDir;
      return (a.amount - b.amount) * sortDir;
    });
    return list;
  }, [transactions, searchQuery, typeFilter, catFilter, sortKey, sortDir]);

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
      <div className="section-header">
        <div className="section-title">All Transactions</div>
        <button
          className="add-btn"
          style={{ display: role === 'admin' ? 'block' : 'none' }}
          onClick={() => openModal()}
        >
          + Add transaction
        </button>
      </div>
      <div className="controls-row">
        <input
          type="text"
          className="search-box"
          placeholder="Search description or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          className="filter-select"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          className="filter-select"
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button
          className={`sort-btn ${sortKey === 'date' ? 'active' : ''}`}
          onClick={() => toggleSort('date')}
        >
          Date ↕
        </button>
        <button
          className={`sort-btn ${sortKey === 'amount' ? 'active' : ''}`}
          onClick={() => toggleSort('amount')}
        >
          Amount ↕
        </button>
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'auto' }}>
        <table className="tx-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th id="actionsHead" style={{ display: role === 'admin' ? '' : 'none' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSortedTransactions.length === 0 ? (
              <tr>
                <td colSpan={role === 'admin' ? 6 : 5}>
                  <div className="empty-state">No transactions match your filters.</div>
                </td>
              </tr>
            ) : (
              filteredSortedTransactions.map(t => {
                const sign = t.type === 'income' ? '+' : '-';
                const amtColor = t.type === 'income' ? 'var(--green)' : 'var(--red)';
                const pillBg = CAT_COLORS[t.cat] ? CAT_COLORS[t.cat] + '18' : '#eee';
                const pillCol = CAT_COLORS[t.cat] || '#888';
                return (
                  <tr key={t.id} className={role === 'admin' ? 'tx-row-admin' : ''}>
                    <td style={{ color: 'var(--muted)', fontSize: '12px' }}>{t.date}</td>
                    <td>{t.desc}</td>
                    <td>
                      <span className="cat-pill" style={{ background: pillBg, color: pillCol }}>
                        {t.cat}
                      </span>
                    </td>
                    <td>
                      <span className={`type-badge ${t.type === 'income' ? 'income-badge' : 'expense-badge'}`}>
                        {t.type}
                      </span>
                    </td>
                    <td className="amount-cell" style={{ textAlign: 'right', color: amtColor }}>
                      {sign}{fmt(t.amount)}
                    </td>
                    {role === 'admin' && (
                      <td>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            onClick={() => openModal(t.id)}
                            style={{ fontSize: '11px', border: '1px solid var(--border)', borderRadius: '5px', padding: '3px 8px', background: 'none', cursor: 'pointer', color: 'var(--muted)' }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteTransaction(t.id)}
                            style={{ fontSize: '11px', border: '1px solid var(--border)', borderRadius: '5px', padding: '3px 8px', background: 'none', cursor: 'pointer', color: 'var(--red)' }}
                          >
                            Del
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;