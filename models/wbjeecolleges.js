const mongoose = require("mongoose");
const wbjee = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 4,
    maxlength: 30,
  },
  category: {
    type: String,
    required: true,
    enum: ["Open", "OBC - A", "OBC - B", "EWS", "ST", "SC", "Tuition Fee Waiver"],
  },
  rank: {
    type: Number,
    required: true,
    min: 1,
  },
  SeatType: {
    type: String,
    required: true,
    enum: ["jee main", "wbjee"], 
  },
},{ collection: 'wbjeecolleges'}, { timestamps: true });
const wbjeecollege = mongoose.model("wbjeecollege",wbjee);
module.exports = wbjeecollege;
