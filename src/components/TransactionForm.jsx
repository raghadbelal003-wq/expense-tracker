import { useState } from "react";
export default function TransactionForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income"); 
  const handleSubmit = (e) => {
    e.preventDefault(); 
     if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("الرجاء إدخال بيانات صحيحة ومبلغ أكبر من الصفر!");
      return;
    }
    const newTransaction = {
      id: Date.now(), 
      title: title,
      amount: Number(amount), 
      type: type
    };

    onAdd(newTransaction);
    setTitle("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid #ccc",
     padding: "15px", margin: "10px 0", borderRadius: "5px" }}>
      <h3>إضافة معاملة جديدة</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input 
          type="text" 
          placeholder="اسم المعاملة" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px" }}
        />
        <input 
          type="number" 
          placeholder="المبلغ" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ padding: "8px" }}
        />
        <select value={type} onChange={(e) => setType(e.target.value)} style={{ padding: "8px" }}>
          <option value="income">دخل (+)</option>
          <option value="expense">مصروف (-)</option>
        </select>
        <button type="submit" style={{ backgroundColor: "#155da9e7", color: "white",
           padding: "10px", border: "none", cursor: "pointer", borderRadius: "4px" }}>
          إضافة المعاملة
        </button>
      </div>
    </form>
  );
}

