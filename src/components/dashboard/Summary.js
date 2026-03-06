import { useMemo } from "react";
import './Summary.css'
import { Link } from "react-router-dom";
import { useTransactions } from "../../context/TransactionContext";

const Summary = () => {
  const {transactions} = useTransactions();

  const expense = useMemo(() => {
    return transactions.reduce((total, item) => {
      return total + Number(item.amount || 0);
    }, 0);
  }, [transactions]);

  return (
    <div className="summary-container">
      <button className="btn btn-sum"><Link to={"/"} className="link">back</Link></button>
      <h2>Summary</h2>

      <div className="summary-box">
        <h3>Total Expense</h3>
        <p>₹ {expense}</p>
      </div>
    </div>
  );
};

export default Summary;