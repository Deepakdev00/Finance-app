import { useState, useEffect } from 'react';
import TopBar from './components/TopBar';
import Overview from './components/Overview';
import Transactions from './components/Transactions';
import Insights from './components/Insights';
import Modal from './components/Modal';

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

const initialTransactions = [
  {id:1, date:'2025-04-03', desc:'Monthly salary', cat:'Salary', type:'income', amount:5200},
  {id:2, date:'2025-04-05', desc:'Apartment rent', cat:'Housing', type:'expense', amount:1450},
  {id:3, date:'2025-04-07', desc:'Grocery shopping', cat:'Food & Dining', type:'expense', amount:128},
  {id:4, date:'2025-04-09', desc:'Netflix & Spotify', cat:'Entertainment', type:'expense', amount:32},
  {id:5, date:'2025-04-11', desc:'Freelance project', cat:'Freelance', type:'income', amount:800},
  {id:6, date:'2025-04-12', desc:'Electricity bill', cat:'Utilities', type:'expense', amount:94},
  {id:7, date:'2025-04-14', desc:'Gym membership', cat:'Healthcare', type:'expense', amount:45},
  {id:8, date:'2025-04-16', desc:'Restaurant dinner', cat:'Food & Dining', type:'expense', amount:87},
  {id:9, date:'2025-04-18', desc:'Uber rides', cat:'Transport', type:'expense', amount:63},
  {id:10, date:'2025-04-20', desc:'Online shopping', cat:'Shopping', type:'expense', amount:245},
  {id:11, date:'2025-05-02', desc:'Monthly salary', cat:'Salary', type:'income', amount:5200},
  {id:12, date:'2025-05-04', desc:'Apartment rent', cat:'Housing', type:'expense', amount:1450},
  {id:13, date:'2025-05-06', desc:'Grocery run', cat:'Food & Dining', type:'expense', amount:145},
  {id:14, date:'2025-05-08', desc:'Doctor visit', cat:'Healthcare', type:'expense', amount:120},
  {id:15, date:'2025-05-10', desc:'Freelance bonus', cat:'Freelance', type:'income', amount:1200},
  {id:16, date:'2025-05-13', desc:'Coffee & snacks', cat:'Food & Dining', type:'expense', amount:58},
  {id:17, date:'2025-05-15', desc:'Internet bill', cat:'Utilities', type:'expense', amount:55},
  {id:18, date:'2025-05-17', desc:'Clothes shopping', cat:'Shopping', type:'expense', amount:310},
  {id:19, date:'2025-05-20', desc:'Bus pass', cat:'Transport', type:'expense', amount:40},
  {id:20, date:'2025-05-22', desc:'Movie tickets', cat:'Entertainment', type:'expense', amount:36},
  {id:21, date:'2025-06-01', desc:'Monthly salary', cat:'Salary', type:'income', amount:5500},
  {id:22, date:'2025-06-03', desc:'Apartment rent', cat:'Housing', type:'expense', amount:1450},
  {id:23, date:'2025-06-05', desc:'Groceries', cat:'Food & Dining', type:'expense', amount:162},
  {id:24, date:'2025-06-07', desc:'Consulting income', cat:'Freelance', type:'income', amount:950},
  {id:25, date:'2025-06-10', desc:'Gas & fuel', cat:'Transport', type:'expense', amount:75},
  {id:26, date:'2025-06-12', desc:'Pharmacy', cat:'Healthcare', type:'expense', amount:38},
  {id:27, date:'2025-06-15', desc:'Home decor', cat:'Shopping', type:'expense', amount:189},
  {id:28, date:'2025-06-18', desc:'Electricity', cat:'Utilities', type:'expense', amount:88},
  {id:29, date:'2025-06-20', desc:'Concert tickets', cat:'Entertainment', type:'expense', amount:95},
  {id:30, date:'2025-06-25', desc:'Weekend brunch', cat:'Food & Dining', type:'expense', amount:74},
];

function App() {
  const [role, setRole] = useState('viewer');
  const [currentPage, setCurrentPage] = useState('overview');
  const [transactions, setTransactions] = useState(initialTransactions);
  const [nextId, setNextId] = useState(31);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [sortKey, setSortKey] = useState('date');
  const [sortDir, setSortDir] = useState(-1);

  const showPage = (page) => {
    setCurrentPage(page);
  };

  const calcTotals = () => {
    let income = 0, expenses = 0;
    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      else expenses += t.amount;
    });
    return { income, expenses, balance: income - expenses };
  };

  const fmt = (n) => '$' + Math.abs(n).toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 0});
  const fmtFull = (n) => '$' + n.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 0});

  const openModal = (id = null) => {
    setEditingId(id);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
  };

  const saveTransaction = (transaction) => {
    if (editingId) {
      setTransactions(prev => prev.map(t => t.id === editingId ? { ...t, ...transaction } : t));
    } else {
      setTransactions(prev => [...prev, { ...transaction, id: nextId }]);
      setNextId(prev => prev + 1);
    }
    closeModal();
  };

  const deleteTransaction = (id) => {
    if (window.confirm('Delete this transaction?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir(prev => -prev);
    } else {
      setSortKey(key);
      setSortDir(-1);
    }
  };

  return (
    <div className="app">
      <TopBar role={role} setRole={setRole} currentPage={currentPage} showPage={showPage} />
      <div className="main">
        {currentPage === 'overview' && (
          <Overview transactions={transactions} calcTotals={calcTotals} fmt={fmt} fmtFull={fmtFull} />
        )}
        {currentPage === 'transactions' && (
          <Transactions
            transactions={transactions}
            role={role}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            typeFilter={typeFilter}
            setTypeFilter={setTypeFilter}
            catFilter={catFilter}
            setCatFilter={setCatFilter}
            sortKey={sortKey}
            sortDir={sortDir}
            toggleSort={toggleSort}
            openModal={openModal}
            deleteTransaction={deleteTransaction}
            fmt={fmt}
          />
        )}
        {currentPage === 'insights' && (
          <Insights transactions={transactions} calcTotals={calcTotals} fmt={fmt} />
        )}
      </div>
      {modalOpen && (
        <Modal
          editingId={editingId}
          transactions={transactions}
          onSave={saveTransaction}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;