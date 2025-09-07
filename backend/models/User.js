const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  cart: [
    { item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' }, quantity: Number }
  ]
});

module.exports = mongoose.model('User', userSchema);
