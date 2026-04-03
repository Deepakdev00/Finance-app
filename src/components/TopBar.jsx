import React from 'react';

const TopBar = ({ role, setRole, currentPage, showPage }) => {
  return (
    <div className="topbar">
      <div className="logo">fin<span>.</span>sight</div>
      <div className="nav-tabs">
        <button
          className={`nav-tab ${currentPage === 'overview' ? 'active' : ''}`}
          onClick={() => showPage('overview')}
        >
          Overview
        </button>
        <button
          className={`nav-tab ${currentPage === 'transactions' ? 'active' : ''}`}
          onClick={() => showPage('transactions')}
        >
          Transactions
        </button>
        <button
          className={`nav-tab ${currentPage === 'insights' ? 'active' : ''}`}
          onClick={() => showPage('insights')}
        >
          Insights
        </button>
      </div>
      <div className="topbar-right">
        <div className="role-badge">
          <label>Role</label>
          <select
            className="role-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default TopBar;