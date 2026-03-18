const router = require("express").Router();
const Order = require("../models/Order");

router.get("/", async(req,res)=>{
    const orders = await Order.find();
    res.json(orders);
});

router.post("/", async(req,res)=>{
    const order = new Order(req.body);
    await order.save();
    res.json(order);
});

router.put("/:id", async(req,res)=>{
    const order = await Order.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(order);
});

router.delete("/:id", async(req,res)=>{
    await Order.findByIdAndDelete(req.params.id);
    res.json({msg:"Deleted"});
});

module.exports = router;