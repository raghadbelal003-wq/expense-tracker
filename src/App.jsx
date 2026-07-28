// ⚠️ تنبيه للطالب: قلل من استخدام الذكاء الاصطناعي وركز على تنفيذ المهام يدويًا لتتعلم بشكل أفضل
// ⚠️ Student warning: Reduce the usage of AI and focus on implementing things manually to learn better
import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import BalanceSummary from "./components/BalanceSummary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [
      { id: 1, title: "راتب العمل", amount: 1500, type: "income" },
      { id: 2, title: "مسحوبات شخصية", amount: 200, type: "expense" }
    ];
  });
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const income = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;

  const addTransaction = (newTx) => {
    setTransactions([...transactions, newTx]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div style={{ width: "45%", margin: "auto", padding: "20px", fontFamily: "sans-serif" }}>
      <h2>تتبع المصروفات</h2>
      <BalanceSummary balance={balance} income={income} expense={expense} />
      <TransactionForm onAdd={addTransaction} />
      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
    </div>
  );
}