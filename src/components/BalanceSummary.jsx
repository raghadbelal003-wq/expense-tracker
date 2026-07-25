export default function BalanceSummary({ balance, income, expense }) {
  return (
    <div style={{ 
      border: "1px solid #ccc", 
      padding: "15px", 
      margin: "10px 0", 
      borderRadius: "5px",
      backgroundColor: "#f9f9f9" 
    }}>
      <h3>الملخص المالي</h3>
      <h2 style={{ color: balance >= 0 ? "green" : "red" }}>
        الرصيد الحالي: ${balance}
      </h2>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
        <p style={{ color: "green", fontWeight: "bold" }}>
          إجمالي الدخل: +${income}
        </p>
        <p style={{ color: "red", fontWeight: "bold" }}>
          إجمالي المصاريف: -${expense}
        </p>
      </div>
    </div>
  );
}

