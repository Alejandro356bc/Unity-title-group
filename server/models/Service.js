const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true }, // e.g. "title-insurance"
    tabLabel: { type: String, required: true },                      // e.g. "Title Insurance"
    heading: { type: String, required: true },                       // e.g. "Title Insurance"
    icon: { type: String, required: true },                          // icon identifier, see icons.js on the client
    paragraphs: { type: [String], default: [] },
    bullets: { type: [String], default: [] },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', ServiceSchema);
