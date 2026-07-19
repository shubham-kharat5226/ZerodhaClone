const { model } = require("mongoose");
const { PositionsSchema } = require("../schemas/PositionsSchema.js");

const PositionsModel = model("Position", PositionsSchema);
module.exports = { PositionsModel };