const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  fname: {
    type: String,
    required: true,
  },
  lname:{
type: String,
required:true,
  },
  address: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('User', itemSchema);