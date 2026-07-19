const { model } = require("mongoose");
const { OrderSchema } = require("../schemas/OrdersSchema.js");

const OrdersModel = model("Order", OrderSchema);
module.exports = { OrdersModel };