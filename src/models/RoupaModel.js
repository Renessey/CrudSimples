const mongoose = require('mongoose');

const RoupaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    size: { type: String, required: true },
    color: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, default: '' },
  },
  { timestamps: true }
);

mongoose.model('RoupaModel', RoupaSchema);
