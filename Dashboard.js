import React, { useState, useEffect } from "react";
import GridLayout from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

import TableWidget from "./components/TableWidget";
import ChartWidget from "./components/ChartWidget";

function Dashboard() {

  const [orders, setOrders] = useState([]);
  const [layout, setLayout] = useState([]);

  const [form, setForm] = useState({
    customerName: "",
    product: "",
    amount: ""
  });

  // ✅ FETCH ORDERS
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    axios.get("http://localhost:5000/api/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  };

  // ✅ DELETE ORDER
  const deleteOrder = (id) => {
    axios.delete(`http://localhost:5000/api/orders/${id}`)
      .then(() => fetchOrders())
      .catch(err => console.error(err));
  };

  // ✅ DELETE CHART
  const deleteWidget = (id) => {
    setLayout(prev => prev.filter(w => w.i !== id));
  };

  // ✅ SUBMIT ORDER
  const submit = () => {

    if (
      !form.customerName.trim() ||
      !form.product.trim() ||
      !form.amount
    ) {
      alert("Please fill all fields");
      return;
    }

    const amountValue = Number(form.amount);

    if (isNaN(amountValue) || amountValue <= 0) {
      alert("Enter valid amount");
      return;
    }

    axios.post("http://localhost:5000/api/orders", {
      customerName: form.customerName.trim(),
      product: form.product.trim(),
      amount: amountValue,
      date: new Date()
    })
    .then(() => {
      fetchOrders();
      setForm({ customerName: "", product: "", amount: "" });
    })
    .catch(err => {
      console.error(err);
      alert("Error saving order");
    });
  };

  // ✅ ADD CHART
  const addChart = (type) => {
    const newWidget = {
      i: uuidv4(),
      x: 6,
      y: 0,
      w: 4,
      h: 0,
      type,
    };

    setLayout(prev => [...prev, newWidget]);
  };

  return (
    <div style={{ padding: "20px", background: "#f5f6fa", minHeight: "100vh" }}>

      {/* 📝 FORM */}
      <h2>Create Order</h2>

      <input
        placeholder="Customer Name"
        value={form.customerName}
        onChange={e => setForm({ ...form, customerName: e.target.value })}
      />

      <input
        placeholder="Product"
        value={form.product}
        onChange={e => setForm({ ...form, product: e.target.value })}
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={e => setForm({ ...form, amount: e.target.value })}
      />

      <button onClick={submit}>Create Order</button>

      {/* 📊 CHART BUTTONS */}
      <h2 style={{ marginTop: "20px" }}>Add Widgets</h2>

<div>

  <h3>Charts</h3>
  <button onClick={() => addChart("bar")}>Bar Chart</button>
  <button onClick={() => addChart("line")}>Line Chart</button>
  <button onClick={() => addChart("pie")}>Pie Chart</button>
  <button onClick={() => addChart("area")}>Area Chart</button>
  <button onClick={() => addChart("scatter")}>Scatter Plot</button>
  <button onClick={() => addChart("kpi")}>KPI Value</button>

</div>
      {/* 📦 GRID */}
      <GridLayout
        cols={6}
        rowHeight={10}
        width={1200}
        draggableHandle=".drag"
        compactType="vertical" 
      >

        {/* ✅ TABLE */}
        <div key="table" data-grid={{ x: 0, y: 0, w: 6, h: 6 }}>
          <TableWidget orders={orders} onDelete={deleteOrder} />
        </div>

        {/* 📊 CHARTS */}
        {layout.map(widget => (
          <div
            key={widget.i}
            data-grid={{
              x: widget.x,
              y: widget.y,
              w: widget.w,
              h: widget.h
            }}
            style={{
              background: "#fff",
              padding: "12px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              height: "100%",
              position: "relative"
            }}
          >

            {/* ❌ MODERN DELETE BUTTON */}
            <button
              onClick={() => deleteWidget(widget.i)}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "rgba(0,0,0,0.6)",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: "28px",
                height: "28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                cursor: "pointer",
                transition: "0.2s"
              }}
              onMouseOver={e => e.target.style.background = "#ff4d4f"}
              onMouseOut={e => e.target.style.background = "rgba(0,0,0,0.6)"}
              title="Delete Chart"
            >
              ✕
            </button>

            {/* DRAG HANDLE */}
            <div
              className="drag"
              style={{
                cursor: "move",
                fontSize: "14px",
                color: "#888",
                marginBottom: "8px"
              }}
            >
              ⠿ Drag
            </div>

            <ChartWidget type={widget.type} orders={orders} />

          </div>
        ))}

      </GridLayout>

    </div>
  );
}

export default Dashboard;