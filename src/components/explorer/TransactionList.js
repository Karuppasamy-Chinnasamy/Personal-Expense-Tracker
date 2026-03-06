import { useState } from "react";
import { db } from "../../firebase";
import { updateDoc, doc } from "firebase/firestore";
import { useTransactions } from "../../context/TransactionContext";

import './TransactionList.css';
import { Link } from "react-router-dom";

function TransactionList() {
  const { transactions, deleteTransaction } = useTransactions();
  const [ search, setSearch ] = useState("");
    
  const filtered = transactions.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  
  const handleEdit = async (item) => {
    const newTitle = prompt("Enter new title", item.title);
    const newAmount = prompt("Enter new amount", item.amount);

    if (!newTitle || !newAmount) return;
    try {
      const transactionRef = doc(db, "transactions", item.id);

      await updateDoc(transactionRef, {
        title: newTitle,
        amount: Number(newAmount)
      });

    } catch (error) {
      console.log("Error updating transaction:", error);
    }
  };

  return (
    <div className="transaction-container">
      <h2 className="transaction-title">Transactions</h2>
      <input
        placeholder="Search..."
        onChange={e => setSearch(e.target.value)}
        className="search-box"
      />
      <button className="btn btn-sum"><Link to={"/summary"} className="link">Total Summary</Link></button>
      {filtered.map(t => (
        <div key={t.id} className="transaction-item">
        <div className="transaction-info">
          <p><span className="transaction-title-text">{t.title} - </span> <span className="transaction-amount">₹{t.amount}</span></p>
        </div>
        <div className="transaction-actions">
          <button className="edit-btn" onClick={()=>handleEdit(t)}>Edit</button>
          <button className="delete-btn" onClick={()=>deleteTransaction(t.id)}>Delete</button>
        </div>
      </div>
      ))}
    </div>
  );
}

export default TransactionList