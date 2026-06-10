const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    year: { type: Number, required: true, min: 1900 },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

mongoose.model('CarModel', CarSchema);
