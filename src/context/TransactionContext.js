import { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "firebase/firestore";
import { useAuth } from "./AuthContext";

const TransactionContext = createContext();

export function useTransactions() {
  return useContext(TransactionContext);
}

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(
      collection(db, "transactions"),
      snapshot => {
        const data = snapshot.docs
          .map(doc => ({ ...doc.data(), id: doc.id }))
          .filter(t => t.userId === user.uid);

        setTransactions(data);
      }
    );

    return () => unsubscribe();
    
  }, [user]);

  // Add Transaction
  const addTransaction = async (title, amount) => {
    if (!user) return;
    await addDoc(collection(db, "transactions"), {
      title,
      amount: Number(amount),
      userId: user.uid,
      date: new Date()
    });
  };

  // Delete Transaction
  const deleteTransaction = async id => {
    await deleteDoc(doc(db, "transactions", id));
  };

  const value = {
    transactions,
    addTransaction,
    deleteTransaction
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
}