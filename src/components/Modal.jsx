import React, { useState, useEffect } from 'react';

const Modal = ({ editingId, transactions, onSave, onClose }) => {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [cat, setCat] = useState('Food & Dining');
  const [type, setType] = useState('expense');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (editingId) {
      const t = transactions.find(x => x.id === editingId);
      if (t) {
        setDesc(t.desc);
        setAmount(t.amount.toString());
        setCat(t.cat);
        setType(t.type);
        setDate(t.date);
      }
    } else {
      setDesc('');+ 
      setAmount('');
      setDate(new Date().toISOString().slice(0, 10));
    }
  }, [editingId, transactions]);

  const handleSave = () => {
    const amt = parseFloat(amount);
    if (!desc.trim() || !amt || !date) {
      alert('Please fill all fields.');
      return;
    }
    onSave({ desc: desc.trim(), amount: amt, cat, type, date });
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop open" onClick={handleBackdropClick}>
      <div className="modal">
        <h3>{editingId ? 'Edit transaction' : 'Add transaction'}</h3>
        <div className="form-group">
          <label className="form-label">Description</label>
          <input
            className="form-input"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="e.g. Grocery run"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Amount ($)</label>
          <input
            className="form-input"
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select" value={cat} onChange={(e) => setCat(e.target.value)}>
              <option>Food & Dining</option>
              <option>Housing</option>
              <option>Transport</option>
              <option>Entertainment</option>
              <option>Healthcare</option>
              <option>Shopping</option>
              <option>Utilities</option>
              <option>Salary</option>
              <option>Freelance</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Type</label>
            <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Date</label>
          <input
            className="form-input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="add-btn" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;