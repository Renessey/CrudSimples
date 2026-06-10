const mongoose = require('mongoose');

const MotoSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    engine: { type: String, required: true },
    year: { type: Number, required: true, min: 1900 },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

mongoose.model('MotoModel', MotoSchema);
