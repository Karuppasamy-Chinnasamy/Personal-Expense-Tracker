import { useState } from "react";
import { useTransactions } from "../../context/TransactionContext";
import './TransactionForm.css'

function TransactionForm() {
  const {addTransaction} = useTransactions();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title || !amount) return;
    
    await addTransaction(title, amount);
    
    setTitle("");
    setAmount("");    
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
        <input
          className="form-input"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        </div>
        <div className="form-group">
        <input
          className="form-input"
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />
        </div>

        <button className="form-button" type="submit">Add Transaction</button>
      </form>
    </div>
  );
}

export default TransactionForm