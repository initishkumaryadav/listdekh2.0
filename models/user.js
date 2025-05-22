const mongoose = require('mongoose');
const userRankSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 4,
    maxlength: 30
  },
  category: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    required: true
  },
  advRank: {
    type: Number // Optional, so no "required: true"
  },
  mainRank: {
    type: Number,
    required: true
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
},{ collection: 'student'});
let userRank = mongoose.model('UserRank', userRankSchema);
module.exports = userRank