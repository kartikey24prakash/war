const mongoose = require('mongoose')

const ConflictSchema = new mongoose.Schema({
  country:        { type: String, required: true },
  conflict_name:  { type: String },
  region:         { type: String },
  since:          { type: String },
  event_type:     { type: String },
  sub_event_type: { type: String },
  fatalities:     { type: Number, default: 0 },
  severity:       { type: Number, default: 1 },
  last_event_date:{ type: String },
  last_location:  { type: String },
  actor1:         { type: String },
  actor2:         { type: String },
  source:         { type: String },
  latitude:       { type: Number },
  longitude:      { type: Number },
  updatedAt:      { type: Date, default: Date.now },
})

module.exports = mongoose.model('Conflict', ConflictSchema)
