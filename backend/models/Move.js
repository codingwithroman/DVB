const mongoose = require('mongoose');

const moveSchema = new mongoose.Schema({
  relationName: { type: String, required: true },
  startingAddress: { type: String },
  destinationAddress: { type: String, required: true },
  cubicMeters: { type: Number },
  extraServices: { type: String },
});

const Move = mongoose.model('Move', moveSchema);

module.exports = Move;
