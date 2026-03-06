import TransactionForm from "../components/explorer/TransactionForm";
import TransactionList from "../components/explorer/TransactionList";

export default function Dashboard() {
  return (
    <div>
      <h1 className="form-title" >Personal Expense Tracker</h1>
      <TransactionForm />
      <TransactionList />
    </div>
  );
}