import React,{useState,useEffect} from "react";
import axios from "axios";

function Orders(){

const [orders,setOrders] = useState([]);
const [form,setForm] = useState({
customerName:"",
product:"",
amount:""
});

useEffect(()=>{
fetchOrders();
},[]);

const fetchOrders=()=>{
axios.get("http://localhost:5000/api/orders")
.then(res=>setOrders(res.data));
};

const submit=()=>{

if(!form.customerName || !form.product || !form.amount){
alert("Please fill the field");
return;
}

axios.post("http://localhost:5000/api/orders",form)
.then(()=>{
fetchOrders();
});
};

return(

<div>

<h2>Customer Orders</h2>

<input placeholder="Customer"
onChange={e=>setForm({...form,customerName:e.target.value})}/>

<input placeholder="Product"
onChange={e=>setForm({...form,product:e.target.value})}/>

<input placeholder="Amount"
onChange={e=>setForm({...form,amount:e.target.value})}/>

<button onClick={submit}>Create Order</button>

<table>

<thead>
<tr>
<th>Customer</th>
<th>Product</th>
<th>Amount</th>
</tr>
</thead>

<tbody>

{orders.map(o=>(
<tr key={o._id}>
<td>{o.customerName}</td>
<td>{o.product}</td>
<td>{o.amount}</td>
</tr>
))}

</tbody>

</table>

</div>

);
}

export default Orders;