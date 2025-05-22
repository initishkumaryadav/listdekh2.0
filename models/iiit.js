const mongo=require("mongoose");
const Schema=mongo.Schema;
const collegeSchema = new Schema({ 
Institute:
{type:String},
AcademicProgram:
{type:String },
Quota:
{type:String },
SeatType:
{type:String},
Gender:
{type:String},
OpeningRank:
{type:Number},
ClosingRank:
{type:Number}},{ collection: 'iiits'});
const iiit=mongo.model("iiit",collegeSchema);
module.exports=iiit;