const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  address: { type: String, default: '' },
  postcode: { type: String, default: '' },
  city: { type: String, default: '' },
  floor: { type: String, default: '' }, // Default to ground floor if not provided
  stairsOrElevator: { type: String, enum: ['Trap', 'Lift', 'N.v.t.', ''], default: '' },
});

const planningSchema = new mongoose.Schema({
  moveDate: { type: Date, default: null }, 
  moveTime: { type: String, default: ''}, 
  moveDuration: { type: String, default: ''},
  moveEventId: { type: String, default: '' },
  houseVisit: { type: String, enum: ['Ja', 'Nee', ''], default: 'Nee'},
  visitDate: { type: Date, default: null },
  visitTime: { type: String, default: '' },
  visitEventId: { type: String, default: '' },
})

const moveSchema = new mongoose.Schema({
  relationName: { type: String, default: '' },
  planningDetails: { type: planningSchema, default: {} },
  startingAddress: { type: addressSchema, default: {} },
  destinationAddress: { type: addressSchema, default: {} },
  cubicMeters: { type: Number, default: 0 },
  extraServices: { type: String, default: '' },
  notes: { type: String, default: '' },
});

const Move = mongoose.model('Move', moveSchema);

module.exports = Move;
