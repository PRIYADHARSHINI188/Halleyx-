const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
    customerName: String,
    product: String,
    amount: Number,
    status: String,
    date: Date
});

module.exports = mongoose.model("Order", OrderSchema);