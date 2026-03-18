import React from "react";
import {
  BarChart, Bar,
  LineChart, Line,
  AreaChart, Area,
  ScatterChart, Scatter,
  PieChart, Pie, Cell,   // ✅ ADD THIS
  XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

function ChartWidget({ type, orders = [] }) {
 const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
  const data = orders.map(o => ({
    name: o.customerName,
    amount: o.amount
  }));

  // 🔥 SWITCH BASED ON TYPE
  if (type === "bar") {
    return (
      <BarChart width={400} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="amount" />
      </BarChart>
    );
  }

  if (type === "line") {
    return (
      <LineChart width={400} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="amount" />
      </LineChart>
    );
  }

  if (type === "area") {
    return (
      <AreaChart width={400} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="amount" />
      </AreaChart>
    );
  }

  if (type === "scatter") {
    return (
      <ScatterChart width={400} height={250}>
        <CartesianGrid />
        <XAxis dataKey="name" />
        <YAxis dataKey="amount" />
        <Tooltip />
        <Scatter data={data} />
      </ScatterChart>
    );
  }
  if (type === "kpi") {
  const total = orders.reduce((sum, o) => sum + o.amount, 0);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Total Revenue</h2>
      <h1>₹ {total}</h1>
    </div>
  );
}
 // ✅ PIE (🔥 FIXED)
  if (type === "pie") {
  return (
    <PieChart width={400} height={250}>
      <Tooltip />
      <Pie
        data={data}
        dataKey="amount"   // ✅ FIXED
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={80}
        label
      >
        {data.map((entry, index) => (
          <Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
    </PieChart>
  );
}

  return <p>No Chart</p>;
}

export default ChartWidget;