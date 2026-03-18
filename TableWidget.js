import React from "react";

function TableWidget({ orders = [], onDelete }) {

  const handleDeleteClick = (id) => {
    if (typeof onDelete === "function") {
      if (window.confirm("Are you sure you want to delete this record?")) {
        onDelete(id);
      }
    } else {
      console.error("onDelete is not a function ❌");
      alert("Delete not working");
    }
  };

  return (
    <div className="widget">

      <h3>Orders Table</h3>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {orders.length === 0 ? (
            <tr>
              <td colSpan="4">No Orders Found</td>
            </tr>
          ) : (
            orders.map(o => (
              <tr key={o._id}>
                <td>{o.customerName}</td>
                <td>{o.product}</td>
                <td>{o.amount}</td>

                <td>
                  <button
                    onClick={() => handleDeleteClick(o._id)}
                    style={{
                      background: "#ff4d4f",   // 🔴 RED
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      cursor: "pointer"
                    }}
                    onMouseOver={e => e.target.style.background = "#d9363e"}
                    onMouseOut={e => e.target.style.background = "#ff4d4f"}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default TableWidget;