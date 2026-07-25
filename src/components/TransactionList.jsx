import TransactionItem from "./TransactionItem";
export default function TransactionList({ transactions, onDelete }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
      <h3>قائمة المعاملات</h3>
      
      {transactions.length === 0 ? (
        <p>لا توجد معاملات بعد.</p>
      ) : (
        <ul>
            {transactions.map((transaction) => (
            <TransactionItem 
              key={transaction.id} 
              transaction={transaction} 
              onDelete={onDelete} 
            />
          ))}

        </ul>
      )}
    </div>
  );
}

