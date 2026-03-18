import React from "react";

function KPIWidget({orders}){

const total = orders.length;

return(
<div className="widget">
<h3>Total Orders</h3>
<h1>{total}</h1>
</div>
);

}

export default KPIWidget;