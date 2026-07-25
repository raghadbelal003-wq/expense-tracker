export default function TransactionItem({ transaction , onDelete }) {
  const isIncome = transaction.type === "income";
  const color = isIncome ? "green" : "red";
  const sign = isIncome ? "+" : "-";

  return (
    <li style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      margin: "8px 0",
      padding: "5px",
      borderBottom: "1px dashed #eee"
    }}>
      <span>{transaction.title}</span>
      <span style={{ color: color, fontWeight: "bold" }}>
        {sign}${transaction.amount}
      </span>
      <button 
        onClick={() => onDelete(transaction.id)}
        style={{ backgroundColor: "#ff4d4d", color: "white", border: "none",
           cursor: "pointer", borderRadius: "3px", padding: "2px 8px" }}
      >
        حذف
      </button>
    </li>
  );
}
